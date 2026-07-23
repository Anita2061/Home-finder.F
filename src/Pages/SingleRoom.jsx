import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { Phone, MessageCircle, Lock, Share2, Flag } from 'lucide-react'
import RoomChat from '../Components/RoomChat'

const API = 'http://localhost:5000'
const fallback = 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80'

const toUrl = (name) => name.startsWith('http') ? name : `${API}/uploads/${name}`

const SingleRoom = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [room, setRoom] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeImg, setActiveImg] = useState('')
  const [editing, setEditing] = useState(false)
  const [showDelete, setShowDelete] = useState(false)
  const [form, setForm] = useState({})
  const [newFile, setNewFile] = useState(null)
  const [newGalleryFiles, setNewGalleryFiles] = useState([])
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [reported, setReported] = useState(false)

  const [userRole, setUserRole] = useState('')

  useEffect(() => {
    const stored = localStorage.getItem('user')
    if (stored) {
      try { const u = JSON.parse(stored); setUserRole(u.role || '') } catch {}
    }
    setIsLoggedIn(!!localStorage.getItem('token'))
    const handler = () => {
      setIsLoggedIn(!!localStorage.getItem('token'))
      const s = localStorage.getItem('user')
      try { const u = JSON.parse(s); setUserRole(u.role || '') } catch {}
    }
    window.addEventListener('userLogin', handler)
    window.addEventListener('storage', handler)
    return () => { window.removeEventListener('userLogin', handler); window.removeEventListener('storage', handler) }
  }, [])

  useEffect(() => {
    let mounted = true
    const fetchRoom = async () => {
      try {
        const res = await fetch(`${API}/api/rooms/${id}`)
        const data = await res.json()
        if (!res.ok) throw new Error(data.message || 'Could not load this room.')
        if (mounted) {
          setRoom(data)
          setActiveImg(data.image ? toUrl(data.image) : fallback)
        }
      } catch (err) {
        if (mounted) setError(err.message)
      } finally {
        if (mounted) setLoading(false)
      }
    }
    if (id) fetchRoom()
    return () => { mounted = false }
  }, [id])

  const startEdit = () => {
    setForm({
      title: room.title, description: room.description, location: room.location,
      price: room.price, type: room.type, amenities: room.amenities?.join(', ') || '',
      contact: room.contact,
    })
    setNewFile(null)
    setNewGalleryFiles([])
    setEditing(true)
  }

  const cancelEdit = () => {
    setEditing(false)
    setNewFile(null)
    setNewGalleryFiles([])
  }

  const handleEditSubmit = async (e) => {
    e.preventDefault()
    try {
      let image = form.image || room.image
      if (newFile) {
        const fd = new FormData()
        fd.append('image', newFile)
        const upRes = await fetch(`${API}/api/rooms/upload`, { method: 'POST', body: fd })
        const upData = await upRes.json()
        if (!upRes.ok) throw new Error(upData.message)
        image = upData.image
      }

      let images = room.images || []
      if (newGalleryFiles.length > 0) {
        const fd = new FormData()
        newGalleryFiles.forEach((f) => fd.append('images', f))
        const upRes = await fetch(`${API}/api/rooms/upload-multiple`, { method: 'POST', body: fd })
        const upData = await upRes.json()
        if (!upRes.ok) throw new Error(upData.message)
        images = [...images, ...upData.images]
      }

      const payload = {
        ...form, price: Number(form.price), image, images,
        amenities: form.amenities.split(',').map(i => i.trim()).filter(Boolean),
      }
      const res = await fetch(`${API}/api/rooms/${id}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Update failed')
      setRoom(data)
      setActiveImg(data.image ? toUrl(data.image) : fallback)
      setEditing(false)
      setNewFile(null)
      setNewGalleryFiles([])
    } catch (err) {
      alert(err.message)
    }
  }

  const handleDelete = async () => {
    try {
      const res = await fetch(`${API}/api/rooms/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Delete failed')
      navigate('/', { replace: true })
    } catch (err) {
      alert(err.message)
    }
  }

  const handleShare = () => {
    const text = `Check out this room: ${room.title} - Rs ${room.price}/mo in ${room.location}`
    const url = window.location.href
    window.open(`https://wa.me/?text=${encodeURIComponent(text + '\n' + url)}`, '_blank')
  }

  const handleReport = () => {
    const reports = JSON.parse(localStorage.getItem('reports') || '[]')
    if (!reports.includes(id)) {
      reports.push(id)
      localStorage.setItem('reports', JSON.stringify(reports))
    }
    setReported(true)
    setTimeout(() => setReported(false), 3000)
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center"><p>Loading...</p></div>
  if (error) return <div className="min-h-screen flex items-center justify-center text-red-600">{error}</div>
  if (!room) return null

  const allImages = [room.image ? toUrl(room.image) : fallback]
  if (room.images?.length) {
    room.images.forEach((img) => allImages.push(toUrl(img)))
  }

  return (
    <div className="min-h-screen bg-blue-50">
      <div className="mx-auto max-w-6xl px-4 py-24">
        <div className="grid gap-8 rounded-3xl bg-white p-6 shadow-lg md:grid-cols-2 md:p-10">
          <div>
            <div className="overflow-hidden rounded-2xl bg-gray-100 mb-4">
              <img src={activeImg} alt={room.title} className="h-full w-full object-cover" />
            </div>
            {allImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {allImages.map((url, i) => (
                  <button key={i} onClick={() => setActiveImg(url)}
                    className={`shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition ${activeImg === url ? 'border-green-500' : 'border-transparent hover:border-gray-300'}`}>
                    <img src={url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
            {!editing && (
              <div className="mt-4 flex gap-2">
                {isLoggedIn && <a href="https://www.google.com/maps?q=Rupandehi" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 border border-green-300 text-green-700 font-semibold py-2.5 rounded-xl text-sm hover:bg-green-50 transition">
                  Google Map
                </a>}
                <button onClick={handleShare} className="flex items-center justify-center gap-2 border border-blue-300 text-blue-700 font-semibold px-4 py-2.5 rounded-xl text-sm hover:bg-blue-50 transition">
                  <Share2 size={16} />Share
                </button>
              </div>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <button onClick={() => navigate(-1)} className="rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold hover:bg-gray-200">← Back</button>
              <div className="flex gap-2">
                {!editing && (
                  <>
                    {(userRole === 'admin' || userRole === 'owner') && <button onClick={startEdit} className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">Edit</button>}
                    {(userRole === 'admin' || userRole === 'owner') && <button onClick={() => setShowDelete(true)} className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">Delete</button>}
                    <button onClick={handleReport} className="rounded-full bg-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-300 transition">
                      {reported ? 'Reported' : <><Flag size={14} className="inline mr-1" />Report</>}
                    </button>
                  </>
                )}
              </div>
            </div>

            {editing ? (
              <form onSubmit={handleEditSubmit} className="space-y-3">
                <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="Title" />
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required rows={3} className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="Description" />
                <div className="grid grid-cols-2 gap-3">
                  <input type="text" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="Location" />
                  <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="Price" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm">
                    <option value="Room">Room</option><option value="Flat">Flat</option><option value="Apartment">Apartment</option>
                  </select>
                  <input type="text" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} required className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="Contact" />
                </div>
                <input type="text" value={form.amenities} onChange={(e) => setForm({ ...form, amenities: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="Amenities (comma separated)" />
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Change Cover Image (optional)</label>
                  <input type="file" accept="image/*" onChange={(e) => setNewFile(e.target.files[0] || null)} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Add More Gallery Images (optional)</label>
                  <input type="file" accept="image/*" multiple onChange={(e) => setNewGalleryFiles([...e.target.files])} className="w-full border rounded-lg px-3 py-2 text-sm" />
                  {newGalleryFiles.length > 0 && <p className="text-xs text-gray-400 mt-1">{newGalleryFiles.length} file(s) selected</p>}
                </div>
                <div className="flex gap-2 pt-2">
                  <button type="submit" className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700">Save</button>
                  <button type="button" onClick={cancelEdit} className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-semibold hover:bg-gray-300">Cancel</button>
                </div>
              </form>
            ) : (
              <>
                <div className="mb-3 flex items-center gap-3">
                  <span className="rounded-full bg-green-600 px-3 py-1 text-sm font-semibold text-white">{room.type}</span>
                  <span className="text-sm text-gray-500">{room.location}</span>
                </div>
                <h1 className="mb-3 text-3xl font-bold">{room.title}</h1>
                <p className="mb-4 text-lg font-semibold text-green-600">Rs {room.price} / monthly</p>
                <p className="mb-5 text-gray-700">{room.description}</p>
                <div className="rounded-2xl border bg-gray-50 p-4 mb-4">
                  <h2 className="mb-2 text-lg font-semibold">Amenities</h2>
                  <div className="flex flex-wrap gap-2">
                    {(room.amenities?.length ? room.amenities : ['Wi-Fi']).map((item) => (
                      <span key={item} className="rounded-full bg-white px-3 py-1 text-sm shadow-sm">{item}</span>
                    ))}
                  </div>
                </div>
                {isLoggedIn ? (
                  <div className="rounded-2xl border bg-gray-50 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-lg font-semibold">Contact Landlord</h2>
                        <p className="text-gray-700 mt-1">{room.contact}</p>
                      </div>
                      <div className="flex gap-2">
                        <a href={`tel:${room.contact}`} className="flex items-center gap-1.5 bg-green-600 text-white px-3 py-2 rounded-xl text-xs font-semibold hover:bg-green-700 transition"><Phone size={14} />Call</a>
                        <a href={`https://wa.me/${room.contact.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 bg-green-500 text-white px-3 py-2 rounded-xl text-xs font-semibold hover:bg-green-600 transition"><MessageCircle size={14} />WhatsApp</a>
                      </div>
                    </div>
                    {room.owner && <div className="mt-3"><RoomChat roomId={room._id} roomOwner={room.owner} /></div>}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-green-200 bg-green-50 p-5 text-center">
                    <Lock className="mx-auto mb-2 text-green-600" size={24} />
                    <p className="text-sm font-semibold text-gray-800 mb-1">Login to Contact Landlord</p>
                    <p className="text-xs text-gray-500 mb-3">You need to be logged in to see contact details and reach the landlord.</p>
                    <Link to="/login" className="inline-block bg-green-600 text-white text-sm font-semibold px-6 py-2 rounded-xl hover:bg-green-700 transition">Login Now</Link>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {showDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="mx-4 w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-bold mb-2">Delete Room?</h3>
            <p className="text-sm text-gray-600 mb-5">This action cannot be undone.</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setShowDelete(false)} className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-semibold hover:bg-gray-200">Cancel</button>
              <button onClick={handleDelete} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SingleRoom
