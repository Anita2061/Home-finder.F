import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Phone, Edit3, Save, X, Home, MessageCircle, LogOut, Building, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';

const API = 'http://localhost:5000';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [allRooms, setAllRooms] = useState([]);
  const [unownedRooms, setUnownedRooms] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '' });
  const [tab, setTab] = useState('dashboard');

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/login', { replace: true });
      return;
    }
    fetchAll();
  }, []);

  const getAuthHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  });

  const fetchAll = async () => {
    setLoading(true);
    setError('');
    await Promise.all([fetchProfile(), fetchMyRooms(), fetchConversations(), fetchAllRooms()]);
    setLoading(false);
  };

  const fetchProfile = async () => {
    try {
      const res = await fetch(`${API}/api/auth/profile`, { headers: getAuthHeaders() });
      const data = await res.json();
      if (data.success) {
        setUser(data.user);
        const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
        if (data.user.role) {
          storedUser.role = data.user.role;
          localStorage.setItem('user', JSON.stringify(storedUser));
        }
        setForm({ name: data.user.name, phone: data.user.phone || '' });
      } else throw new Error(data.message);
    } catch (e) { setError('Failed to load profile: ' + e.message); }
  };

  const fetchMyRooms = async () => {
    try {
      const res = await fetch(`${API}/api/rooms/my-rooms`, { headers: getAuthHeaders() });
      const data = await res.json();
      if (Array.isArray(data)) {
        setRooms(data);
        setUnownedRooms(data.filter((r) => !r.owner));
      }
    } catch {}
  };

  const fetchAllRooms = async () => {
    try {
      const res = await fetch(`${API}/api/rooms`);
      const data = await res.json();
      if (Array.isArray(data)) setAllRooms(data);
    } catch {}
  };

  const fetchConversations = async () => {
    try {
      const res = await fetch(`${API}/api/room-messages/conversations`, { headers: getAuthHeaders() });
      const data = await res.json();
      if (data.success) setConversations(data.conversations);
    } catch {}
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API}/api/auth/profile`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setUser(data.user);
        const stored = JSON.parse(localStorage.getItem('user') || '{}');
        stored.name = data.user.name;
        localStorage.setItem('user', JSON.stringify(stored));
        window.dispatchEvent(new Event('userLogin'));
        setEditing(false);
      } else throw new Error(data.message);
    } catch (e) { alert(e.message); }
  };

  const handleClaimRoom = async (roomId) => {
    if (!confirm('Claim this room as your own?')) return;
    try {
      const res = await fetch(`${API}/api/rooms/claim`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ roomId }),
      });
      if (res.ok) {
        setRooms((prev) => prev.map((r) => r._id === roomId ? { ...r, owner: { _id: user._id, name: user.name, email: user.email } } : r));
        setUnownedRooms((prev) => prev.filter((r) => r._id !== roomId));
      } else {
        const data = await res.json();
        alert(data.message);
      }
    } catch {}
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const isOwnedByMe = (room) => {
    if (!room.owner) return false;
    if (typeof room.owner === 'object' && room.owner._id) return room.owner._id === user?._id;
    return room.owner === user?._id;
  };

  const totalMessages = conversations.length;
  const profileRooms = rooms.filter(isOwnedByMe);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><p className="text-gray-500 animate-pulse">Loading dashboard...</p></div>;
  if (!user) return <div className="min-h-screen flex items-center justify-center text-red-600">Failed to load profile. <button onClick={fetchAll} className="ml-2 text-green-600 underline">Retry</button></div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center border-2 border-white/30">
                  <User size={32} />
                </div>
                <div>
                  <h1 className="text-2xl font-bold">{user.name}</h1>
                  <p className="text-green-100 text-sm">{user.email}</p>
                  <span className="inline-block mt-1 bg-yellow-400 text-yellow-900 text-xs font-semibold px-2 py-0.5 rounded-full">Owner</span>
                </div>
              </div>
              <button onClick={handleLogout} className="flex items-center gap-1 bg-white/20 px-3 py-2 rounded-xl text-sm hover:bg-white/30 transition">
                <LogOut size={14} /> Logout
              </button>
            </div>
          </div>

          <div className="p-6">
            {error && <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl">{error}</div>}

            {editing ? (
              <form onSubmit={handleUpdateProfile} className="mb-6 p-4 bg-gray-50 rounded-2xl space-y-3 border">
                <h3 className="font-semibold text-gray-700 flex items-center gap-2"><Edit3 size={16} /> Edit Profile</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" className="w-full border rounded-lg px-3 py-2 text-sm" required />
                  <input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone" className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div className="flex gap-2">
                  <button type="submit" className="flex items-center gap-1 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-700"><Save size={14} /> Save</button>
                  <button type="button" onClick={() => setEditing(false)} className="flex items-center gap-1 bg-gray-200 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-300"><X size={14} /> Cancel</button>
                </div>
              </form>
            ) : (
              <div className="mb-6 p-4 bg-gray-50 rounded-2xl border">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="flex items-center gap-2 text-sm text-gray-600"><Mail size={14} /> {user.email}</p>
                    <p className="flex items-center gap-2 text-sm text-gray-600"><Phone size={14} /> {user.phone || 'Not set'}</p>
                  </div>
                  <button onClick={() => setEditing(true)} className="flex items-center gap-1 text-sm text-green-600 hover:text-green-800 font-semibold"><Edit3 size={14} /> Edit</button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 text-center">
                <MessageSquare size={24} className="mx-auto mb-1 text-blue-600" />
                <p className="text-2xl font-bold text-blue-700">{totalMessages}</p>
                <p className="text-xs text-blue-600">Messages</p>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-2xl p-4 text-center">
                <CheckCircle size={24} className="mx-auto mb-1 text-purple-600" />
                <p className="text-2xl font-bold text-purple-700">{profileRooms.length}</p>
                <p className="text-xs text-purple-600">Claimed</p>
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 text-center">
                <AlertCircle size={24} className="mx-auto mb-1 text-yellow-600" />
                <p className="text-2xl font-bold text-yellow-700">{unownedRooms.length}</p>
                <p className="text-xs text-yellow-600">Unclaimed</p>
              </div>
            </div>

            <div className="flex gap-2 md:gap-4 border-b mb-6 overflow-x-auto">
              {['dashboard', 'rooms', 'messages', 'all-rooms'].map((t) => (
                <button key={t} onClick={() => setTab(t)} className={`pb-3 text-sm font-semibold whitespace-nowrap transition ${tab === t ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500 hover:text-gray-700'}`}>
                  {t === 'dashboard' && 'Dashboard'}
                  {t === 'rooms' && `My Rooms (${profileRooms.length})`}
                  {t === 'messages' && `Messages (${totalMessages})`}
                  {t === 'all-rooms' && `All Listings (${allRooms.length})`}
                </button>
              ))}
            </div>

            {tab === 'dashboard' && (
              <div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="border rounded-2xl p-5">
                    <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2"><Home size={18} /> Recent Rooms</h3>
                    {profileRooms.length === 0 ? (
                      <p className="text-sm text-gray-500">No rooms yet.</p>
                    ) : (
                      <div className="space-y-2">
                        {profileRooms.slice(0, 3).map((room) => (
                          <Link key={room._id} to={`/room/${room._id}`} className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition">
                            <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                              <img src={room.image ? (room.image.startsWith('http') ? room.image : `${API}/uploads/${room.image}`) : ''} alt="" className="w-full h-full object-cover" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-semibold text-gray-800 truncate">{room.title}</p>
                              <p className="text-xs text-gray-500">Rs {room.price}/mo</p>
                            </div>
                          </Link>
                        ))}
                        {profileRooms.length > 3 && <p className="text-xs text-gray-400 mt-1">+{profileRooms.length - 3} more rooms</p>}
                      </div>
                    )}
                  </div>
                  <div className="border rounded-2xl p-5">
                    <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2"><MessageCircle size={18} /> Recent Messages</h3>
                    {conversations.length === 0 ? (
                      <p className="text-sm text-gray-500">No messages yet. They appear when someone contacts you about a room.</p>
                    ) : (
                      <div className="space-y-2">
                        {conversations.slice(0, 3).map((msg, i) => (
                          <div key={i} className="p-2 rounded-xl hover:bg-gray-50 transition">
                            <p className="text-xs text-gray-500">From: {msg.sender?.name || 'Unknown'} about <span className="font-semibold">{msg.room?.title || 'a room'}</span></p>
                            <p className="text-sm text-gray-700 truncate">{msg.message}</p>
                          </div>
                        ))}
                        {conversations.length > 3 && <p className="text-xs text-gray-400 mt-1">+{conversations.length - 3} more conversations</p>}
                      </div>
                    )}
                  </div>
                </div>
                {unownedRooms.length > 0 && (
                  <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-2xl">
                    <div className="flex items-center gap-2 text-yellow-800 font-semibold mb-2"><AlertCircle size={18} /> Unclaimed Rooms Found</div>
                    <p className="text-sm text-yellow-700 mb-3">{unownedRooms.length} room(s) in the database don't have an owner assigned. Claim them to manage them.</p>
                    <button onClick={() => setTab('rooms')} className="bg-yellow-600 text-white text-sm px-4 py-2 rounded-xl hover:bg-yellow-700 transition">View Unclaimed Rooms</button>
                  </div>
                )}
              </div>
            )}

            {tab === 'rooms' && (
              <div>
                <p className="text-sm text-gray-500 mb-4">{profileRooms.length} claimed · {unownedRooms.length} unclaimed</p>
                {rooms.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <Home size={48} className="mx-auto mb-3 text-gray-300" />
                    <p className="font-semibold">No rooms found</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    {rooms.map((room) => {
                      const isClaimed = isOwnedByMe(room);
                      return (
                        <div key={room._id} className={`border rounded-2xl overflow-hidden hover:shadow-md transition ${!isClaimed ? 'border-yellow-300 bg-yellow-50/30' : ''}`}>
                          <div className="relative h-40 bg-gray-100">
                            <img src={room.image ? (room.image.startsWith('http') ? room.image : `${API}/uploads/${room.image}`) : 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80'} alt={room.title} className="w-full h-full object-cover" />
                            <span className="absolute top-2 left-2 bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded-lg">{room.type}</span>
                            {!isClaimed && <span className="absolute top-2 right-2 bg-yellow-500 text-white text-xs font-semibold px-2 py-1 rounded-lg">Unclaimed</span>}
                          </div>
                          <div className="p-4">
                            <h3 className="font-bold text-gray-800 truncate">{room.title}</h3>
                            <p className="text-sm text-gray-500">{room.location}</p>
                            <p className="text-green-600 font-semibold mt-1">Rs {room.price} / monthly</p>
                            <div className="flex gap-2 mt-3 flex-wrap">
                              <Link to={`/room/${room._id}`} className="text-sm text-blue-600 hover:underline">View</Link>
                              {!isClaimed && <button onClick={() => handleClaimRoom(room._id)} className="text-sm text-yellow-600 hover:underline font-semibold">Claim</button>}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {tab === 'messages' && (
              <div>
                {conversations.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <MessageCircle size={48} className="mx-auto mb-3 text-gray-300" />
                    <p className="font-semibold">No messages yet</p>
                    <p className="text-sm">When someone messages you about your rooms, they'll appear here.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {conversations.map((msg, i) => (
                      <div key={msg._id || i} className="border rounded-2xl p-4 hover:shadow-sm transition">
                        <div className="flex items-center gap-3">
                          {msg.room && (
                            <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                              <img src={msg.room.image ? (msg.room.image.startsWith('http') ? msg.room.image : `${API}/uploads/${msg.room.image}`) : ''} alt="" className="w-full h-full object-cover" />
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-sm text-gray-800 truncate">{msg.room?.title || 'Unknown Room'}</p>
                            <p className="text-xs text-gray-500">
                              {msg.sender?._id === user._id ? 'You' : `From: ${msg.sender?.name || 'Unknown'}`}
                              {msg.receiver?._id === user._id && msg.sender?._id !== user._id ? ' (to you)' : ''}
                            </p>
                            <p className="text-sm text-gray-600 truncate mt-0.5">{msg.message}</p>
                            <p className="text-xs text-gray-400 mt-0.5">{new Date(msg.createdAt).toLocaleString()}</p>
                          </div>
                          <Link to={`/room/${msg.room?._id}`} className="shrink-0 text-xs text-green-600 font-semibold hover:underline">View Room</Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === 'all-rooms' && (
              <div>
                <p className="text-sm text-gray-500 mb-4">All {allRooms.length} room listings in the system</p>
                {allRooms.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <Building size={48} className="mx-auto mb-3 text-gray-300" />
                    <p className="font-semibold">No rooms in the system</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b text-left text-gray-500">
                          <th className="pb-3 pr-4">Room</th>
                          <th className="pb-3 pr-4">Type</th>
                          <th className="pb-3 pr-4">Price</th>
                          <th className="pb-3 pr-4">Location</th>
                          <th className="pb-3 pr-4">Owner</th>
                          <th className="pb-3">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {allRooms.map((room) => (
                          <tr key={room._id} className="border-b last:border-0 hover:bg-gray-50">
                            <td className="py-3 pr-4">
                              <div className="flex items-center gap-2">
                                <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                                  <img src={room.image ? (room.image.startsWith('http') ? room.image : `${API}/uploads/${room.image}`) : ''} alt="" className="w-full h-full object-cover" />
                                </div>
                                <span className="font-semibold text-gray-800 truncate max-w-[150px]">{room.title}</span>
                              </div>
                            </td>
                            <td className="py-3 pr-4"><span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-0.5 rounded-full">{room.type}</span></td>
                            <td className="py-3 pr-4 font-medium">Rs {room.price}</td>
                            <td className="py-3 pr-4 text-gray-500">{room.location}</td>
                            <td className="py-3 pr-4">{room.owner ? <span className="text-xs">{room.owner.name || room.owner.email || 'Claimed'}</span> : <span className="text-xs text-yellow-600">Unclaimed</span>}</td>
                            <td className="py-3">
                              <Link to={`/room/${room._id}`} className="text-xs text-blue-600 hover:underline mr-3">View</Link>
                              {!room.owner && <button onClick={() => handleClaimRoom(room._id)} className="text-xs text-yellow-600 hover:underline font-semibold">Claim</button>}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
