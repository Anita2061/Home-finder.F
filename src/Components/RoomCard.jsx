import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Heart } from 'lucide-react';

const fallback = 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80';

const getWishlist = () => JSON.parse(localStorage.getItem('wishlist') || '[]');
const setWishlist = (ids) => localStorage.setItem('wishlist', JSON.stringify(ids));

const RoomCard = ({ room }) => {
  const [wishlisted, setWishlisted] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    setLoggedIn(!!localStorage.getItem('token'));
    setWishlisted(getWishlist().includes(room?._id));
  }, [room?._id]);

  const toggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const ids = getWishlist();
    const updated = wishlisted ? ids.filter((id) => id !== room._id) : [...ids, room._id];
    setWishlist(updated);
    setWishlisted(!wishlisted);
    window.dispatchEvent(new Event('wishlistUpdate'));
  };

  const img = room?.image
    ? (room.image.startsWith('http') ? room.image : `http://localhost:5000/uploads/${room.image}`)
    : fallback;

  return (
    <Link to={`/room/${room?._id}`} className="block overflow-hidden rounded-lg border bg-white shadow-sm hover:-translate-y-1 hover:shadow-md transition relative">
      {loggedIn && <button onClick={toggleWishlist} className="absolute top-3 right-3 z-10 p-1.5 bg-white/80 rounded-full hover:bg-white transition">
        <Heart size={18} className={wishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
      </button>}
      <div className="relative aspect-[3/4] bg-gray-200">
        <img src={img} alt={room?.title} className="h-full w-full object-cover" />
        <span className="absolute left-3 top-3 rounded-full bg-green-600 px-3 py-1 text-xs font-bold text-white">{room?.type}</span>
      </div>
      <div className="p-4">
        <h3 className="mb-1 truncate font-bold">{room?.title}</h3>
        <p className="mb-2 text-sm text-gray-600 flex items-center gap-1"><MapPin size={14} className="text-green-500" />{room?.location}</p>
        <p className="font-bold text-green-600">Rs {room?.price} <span className="text-xs font-normal text-gray-500">/mo</span></p>
      </div>
    </Link>
  );
};

export default RoomCard;
