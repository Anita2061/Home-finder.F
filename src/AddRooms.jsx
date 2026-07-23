import { useState } from 'react';

const AddRooms = () => {
  const [form, setForm] = useState({ title: '', description: '', location: '', price: '', type: 'Room', image: '', amenities: '', contact: '', lat: '', lng: '' });
  const [file, setFile] = useState(null);
  const [galleryFiles, setGalleryFiles] = useState([]);
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');

    try {
      let imageUrl = form.image;
      if (file) {
        const fd = new FormData();
        fd.append('image', file);
        const upRes = await fetch('http://localhost:5000/api/rooms/upload', { method: 'POST', body: fd });
        const upData = await upRes.json();
        if (!upRes.ok) throw new Error(upData.message);
        imageUrl = upData.image;
      } else if (!imageUrl) {
        throw new Error('Please choose an image file');
      }

      let gallery = [];
      if (galleryFiles.length > 0) {
        const fd = new FormData();
        galleryFiles.forEach((f) => fd.append('images', f));
        const upRes = await fetch('http://localhost:5000/api/rooms/upload-multiple', { method: 'POST', body: fd });
        const upData = await upRes.json();
        if (!upRes.ok) throw new Error(upData.message);
        gallery = upData.images;
      }

      const payload = {
        ...form, image: imageUrl, images: gallery,
        amenities: form.amenities.split(',').map(i => i.trim()).filter(Boolean), price: Number(form.price),
        lat: form.lat ? Number(form.lat) : undefined,
        lng: form.lng ? Number(form.lng) : undefined,
      };
      const res = await fetch('http://localhost:5000/api/rooms', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setMsg('Room added successfully!');
      setForm({ title: '', description: '', location: '', price: '', type: 'Room', image: '', amenities: '', contact: '', lat: '', lng: '' });
      setFile(null);
      setGalleryFiles([]);
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Add a New Room</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="title" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="w-full border rounded-lg px-3 py-2" />
          <textarea name="description" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required rows="4" className="w-full border rounded-lg px-3 py-2" />
          <div className="grid md:grid-cols-2 gap-4">
            <input type="text" name="location" placeholder="Location (Butwal / Rupandehi area)" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required className="w-full border rounded-lg px-3 py-2" />
            <input type="number" name="price" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required className="w-full border rounded-lg px-3 py-2" />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <select name="type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full border rounded-lg px-3 py-2">
              <option value="Room">Room</option><option value="Flat">Flat</option><option value="Apartment">Apartment</option>
            </select>
            <div>
              <label className="block text-sm text-gray-500 mb-1">Cover Image *</label>
              <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0] || null)} className="w-full border rounded-lg px-3 py-2" />
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-500 mb-1">Additional Gallery Images (optional)</label>
            <input type="file" accept="image/*" multiple onChange={(e) => setGalleryFiles([...e.target.files])} className="w-full border rounded-lg px-3 py-2" />
            {galleryFiles.length > 0 && (
              <p className="text-xs text-gray-400 mt-1">{galleryFiles.length} file(s) selected</p>
            )}
          </div>
          <input type="text" name="amenities" placeholder="Amenities (comma separated)" value={form.amenities} onChange={(e) => setForm({ ...form, amenities: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
          <input type="text" name="contact" placeholder="Contact" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} required className="w-full border rounded-lg px-3 py-2" />
          <div className="grid md:grid-cols-2 gap-4">
            <input type="text" name="lat" placeholder="Latitude (e.g. 27.7172)" value={form.lat} onChange={(e) => setForm({ ...form, lat: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
            <input type="text" name="lng" placeholder="Longitude (e.g. 85.3240)" value={form.lng} onChange={(e) => setForm({ ...form, lng: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
          </div>
          <p className="text-xs text-gray-400 -mt-2">Find coordinates from <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-green-600 underline">Google Maps</a> — right-click a location and select "What's here?"</p>
          <button type="submit" className="w-full bg-green-600 text-white font-semibold py-2.5 rounded-lg hover:bg-green-800">Add Room</button>
        </form>

        {msg && <p className="mt-4 text-sm text-green-600">{msg}</p>}
      </div>
    </div>
  );
};

export default AddRooms;
