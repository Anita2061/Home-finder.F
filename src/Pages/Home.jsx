import { useState, useEffect, useRef, useCallback } from 'react';
import { MapPin } from 'lucide-react';
import RoomCard from '../Components/RoomCard';

const Home = () => {
  const [properties, setProperties] = useState([]);
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [loading, setLoading] = useState(false);
  const carouselRefs = useRef({});

  const setCarouselRef = useCallback((name) => (el) => {
    if (el) carouselRefs.current[name] = el;
  }, []);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (location) params.append('location', location);
      if (type) params.append('type', type);
      if (maxPrice) params.append('maxPrice', maxPrice);

      const res = await fetch(`http://localhost:5000/api/rooms?${params}`);
      const data = await res.json();
      setProperties(data);
    } catch {
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProperties(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    Object.values(carouselRefs.current).forEach(ref => { if (ref) ref.scrollLeft = 0; });
    fetchProperties();
  };

  const scrollCarousel = (name, dir) => {
    const el = carouselRefs.current[name];
    if (el) {
      el.scrollBy({ left: dir === 'left' ? -400 : 400, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-gray-50/50 min-h-screen">
      <header className="bg-gradient-to-b from-green-50/70 via-green-50/30 to-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-black sm:text-5xl text-gray-900 mb-4 leading-tight">
            Find Your Next Ideal <p className="text-green-700">Room or Flat or Apartment</p>
          </h1>

          <form onSubmit={handleSearch} className="bg-white border rounded-2xl p-4 shadow-xl flex flex-col md:flex-row gap-3 max-w-3xl mx-auto">
            <div className="relative flex-1">
              <MapPin size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-green-500" />
              <input type="text" placeholder="Enter location..." value={location} onChange={(e) => setLocation(e.target.value)} className="w-full pl-10 pr-4 py-3.5 bg-gray-50/60 border border-green-200 text-sm rounded-xl" />
            </div>
            <select value={type} onChange={(e) => setType(e.target.value)} className="px-4 py-3.5 bg-gray-50/60 border border-green-200 text-sm rounded-xl">
              <option value="">All</option>
              <option value="Room">Room</option>
              <option value="Flat">Flat</option>
              <option value="Apartment">Apartment</option>
            </select>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-green-500 font-bold text-sm">Rs</span>
              <input type="number" placeholder="Max price..." value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="w-full pl-10 pr-4 py-3.5 bg-gray-50/60 border border-green-200 text-sm rounded-xl" />
            </div>
            <button type="submit" className="bg-green-500 hover:bg-green-700 text-white font-bold px-8 py-3.5 rounded-xl">Search</button>
          </form>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-black text-gray-900">Find Your Next Home</h2>
          <span className="bg-gray-100 text-gray-700 text-xs font-bold px-3 py-1.5 rounded-lg">{properties.length} Results</span>
        </div>

        {loading ? (
          <div className="text-center py-24"><p className="text-gray-500">Loading...</p></div>
        ) : properties.length === 0 ? (
          <div className="text-center py-20">
            <h3 className="text-lg font-bold">No rooms found</h3>
            <p className="text-sm text-gray-500">Try a different location or add a room.</p>
          </div>
        ) : (
          <div className="space-y-10">
            {['Room', 'Flat', 'Apartment'].map((type) => {
              const items = properties.filter(p => p.type === type);
              if (items.length === 0) return null;
              return (
                <div key={type}>
                  <h3 className="text-lg font-black text-gray-900 mb-3 flex items-center gap-2">
                    <span>{type}s</span>
                    <span className="bg-green-100 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full">{items.length}</span>
                  </h3>
                  <div className="relative group">
                    <button onClick={() => scrollCarousel(type, 'left')} className="absolute -left-6 top-1/2 z-10 bg-gray-900 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition">❮</button>
                    <div ref={setCarouselRef(type)} className="flex gap-6 overflow-x-auto pb-4" style={{ scrollbarWidth: 'none' }}>
                      {items.map((p) => (
                        <div key={p._id} className="flex-shrink-0 w-72"><RoomCard room={p} /></div>
                      ))}
                    </div>
                    <button onClick={() => scrollCarousel(type, 'right')} className="absolute -right-6 top-1/2 z-10 bg-gray-900 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition">❯</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

export default Home
