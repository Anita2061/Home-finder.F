import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import RoomCard from '../Components/RoomCard';

const SavedRooms = () => {
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem('token')) { navigate('/login', { replace: true }); return; }
    const ids = JSON.parse(localStorage.getItem('wishlist') || '[]');
    if (ids.length === 0) {
      setRooms([]);
      setLoading(false);
      return;
    }
    fetch('http://localhost:5000/api/rooms')
      .then((r) => r.json())
      .then((all) => {
        const ordered = ids.map((id) => all.find((p) => p._id === id)).filter(Boolean);
        setRooms(ordered);
        setLoading(false);
      })
      .catch(() => { setRooms([]); setLoading(false); });
  }, []);

  const refresh = () => {
    const ids = JSON.parse(localStorage.getItem('wishlist') || '[]');
    if (ids.length === 0) { setRooms([]); return; }
    fetch('http://localhost:5000/api/rooms')
      .then((r) => r.json())
      .then((all) => {
        const ordered = ids.map((id) => all.find((p) => p._id === id)).filter(Boolean);
        setRooms(ordered);
      })
      .catch(() => setRooms([]));
  };

  useEffect(() => {
    const handler = () => refresh();
    window.addEventListener('storage', handler);
    window.addEventListener('wishlistUpdate', handler);
    return () => { window.removeEventListener('storage', handler); window.removeEventListener('wishlistUpdate', handler); };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-10">
          <Heart size={28} className="text-red-500 fill-red-500" />
          <h1 className="text-3xl font-black text-gray-900">Saved Rooms</h1>
          <span className="bg-gray-200 text-gray-700 text-sm font-bold px-3 py-1 rounded-lg">{rooms.length}</span>
        </div>

        {loading ? (
          <div className="text-center py-24"><p className="text-gray-500">Loading...</p></div>
        ) : rooms.length === 0 ? (
          <div className="text-center py-24">
            <Heart size={48} className="mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-bold text-gray-700">No saved rooms yet</h3>
            <p className="text-sm text-gray-500 mt-1">Click the heart icon on any room to save it here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {rooms.map((p) => (
              <RoomCard key={p._id} room={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedRooms;
