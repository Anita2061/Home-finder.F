import { useState, useEffect } from 'react';
import { MapPin, Shield, Users, Building2, Award, Search, Home, BadgeCheck, PhoneCall, List, Mail, Phone, Clock, Send } from 'lucide-react';
import RoomCard from '../Components/RoomCard';

const stat = [
  { label: 'Properties Listed', value: '100+' },
  { label: 'Happy Tenants', value: '200+' },
  { label: 'Verified Owners', value: '50+' },
  { label: 'Areas Covered', value: 'Rupandehi' },
];

const services = [
  { icon: Search, title: 'Find Rooms', desc: 'Browse verified rooms, flats, and apartments across Butwal and Rupandehi. Filter by location, type, and budget.' },
  { icon: List, title: 'List Your Property', desc: 'Owners can list their properties for free. Add photos, set a price, and connect directly with tenants.' },
  { icon: BadgeCheck, title: 'Verified Listings', desc: 'Every listing goes through a verification process — accurate details, no spam posts, no wasted visits.' },
  { icon: PhoneCall, title: 'Direct Contact', desc: 'Get the owner\'s contact number instantly. No broker, no commission — direct communication.' },
  { icon: Home, title: 'All Property Types', desc: 'Room, flat, apartment — find all types of rental properties in Butwal and Rupandehi.' },
  { icon: Building2, title: 'Rupandehi Focus', desc: 'We are focused only on Butwal and Rupandehi district — easy for students and professionals alike.' },
];

const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
];

const applySort = (list, sort) => {
  const sorted = [...list];
  if (sort === 'price-low') sorted.sort((a, b) => a.price - b.price);
  else if (sort === 'price-high') sorted.sort((a, b) => b.price - a.price);
  return sorted;
};

const MainPage = () => {
  const [properties, setProperties] = useState([]);
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(false);

  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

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
    if (carouselRef.current) carouselRef.current.scrollLeft = 0;
    fetchProperties();
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setContactForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  const sorted = applySort(properties, sort);
  const rooms = sorted.filter(p => p.type === 'Room');
  const flats = sorted.filter(p => p.type === 'Flat');
  const apartments = sorted.filter(p => p.type === 'Apartment');

  const renderSection = (title, items) => (
    <div className="mb-12">
      <h2 className="text-xl font-black text-gray-900 mb-4 flex items-center gap-2">
        <span>{title}</span>
        <span className="bg-green-100 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full">{items.length}</span>
      </h2>
      {items.length === 0 ? (
        <p className="text-sm text-gray-400 py-6 text-center border border-dashed border-gray-200 rounded-xl">No {title.toLowerCase()} available</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {items.map((p) => <RoomCard key={p._id} room={p} />)}
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-gray-50">
      {/* ── Home Section ── */}
      <section id="home">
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

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <h2 className="text-2xl font-black text-gray-900">Find Your Next Home</h2>
            <div className="flex items-center gap-3">
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="border rounded-lg px-3 py-2 text-sm bg-white">
                {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <span className="bg-gray-100 text-gray-700 text-xs font-bold px-3 py-1.5 rounded-lg">{properties.length} Results</span>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-24"><p className="text-gray-500">Loading...</p></div>
          ) : sorted.length === 0 ? (
            <div className="text-center py-20">
              <h3 className="text-lg font-bold">No rooms found</h3>
              <p className="text-sm text-gray-500">Try a different location or add a room.</p>
            </div>
          ) : (
            <div>
              {renderSection('Rooms', rooms)}
              {renderSection('Flats', flats)}
              {renderSection('Apartments', apartments)}
            </div>
          )}
        </div>

      </section>

      {/* ── About Section ── */}
      <section id="about" className="bg-gray-50">
        <div className="bg-gradient-to-br from-green-700 via-green-600 to-green-800 text-white py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-black mb-4">About Room Finder</h1>
            <p className="text-lg text-green-100 max-w-2xl mx-auto">Find rooms, flats, and apartments across Butwal and Rupandehi — easy and reliable.</p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 -mt-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stat.map((s) => (
              <div key={s.label} className="bg-white rounded-2xl shadow-lg p-6 text-center">
                <p className="text-3xl font-black text-green-600">{s.value}</p>
                <p className="text-sm text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-20">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Building2, title: 'Our Mission', desc: 'Helping people in Butwal and Rupandehi find reliable rooms, flats, and apartments easily.' },
              { icon: Shield, title: 'Trusted Listings', desc: 'All listings are verified. Browse with confidence and connect directly with property owners.' },
              { icon: Users, title: 'Community First', desc: 'We focus on building a community of satisfied tenants and responsible owners — supporting every step.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl shadow-md p-8 text-center">
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-5"><Icon className="text-green-600" size={28} /></div>
                <h3 className="text-xl font-bold mb-3">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Award className="mx-auto mb-4 text-green-600" size={40} />
            <h2 className="text-3xl font-black mb-4">Why Choose Us?</h2>
            <div className="grid md:grid-cols-2 gap-6 text-left mt-8">
              {['Direct Owner Contact — no broker needed', 'Verified & Accurate Listings', 'Search by Location, Type & Budget', 'List for Free & Rent for Free'].map((item) => (
                <div key={item} className="flex items-center gap-3 bg-green-50 rounded-xl px-5 py-4"><Shield className="text-green-600 shrink-0" size={20} /><span className="text-gray-700">{item}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Services Section ── */}
      <section id="services" className="bg-gray-50 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-5xl font-black mb-4 text-green-700">Our Services</h1>
        </div>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl shadow-md p-6">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4"><Icon className="text-green-600" size={24} /></div>
                <h3 className="text-lg font-bold mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact Section ── */}
      <section id="contact" className="bg-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-5xl font-black mb-4 text-green-700">Get in Touch</h1>
          <p className="text-lg text-black">Have a question, feedback, or need help?</p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-2xl font-bold mb-6">Drop Us a Message</h2>
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <input type="text" placeholder="Your Name" value={contactForm.name} onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })} required className="w-full border rounded-xl px-4 py-3 text-sm" />
                <input type="email" placeholder="Your Email" value={contactForm.email} onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })} required className="w-full border rounded-xl px-4 py-3 text-sm" />
                <textarea placeholder="Your Message" rows={5} value={contactForm.message} onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })} required className="w-full border rounded-xl px-4 py-3 text-sm" />
                <button type="submit" className="bg-green-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-green-700 transition flex items-center gap-2"><Send size={18} />Send Message</button>
                {sent && <p className="text-sm text-green-600 font-medium">Message sent successfully! We'll get back to you soon.</p>}
              </form>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              <div className="space-y-5">
                {[
                  { icon: Mail, label: 'Email', value: 'support@roomfinder.com', extra: 'We reply within 24 hours' },
                  { icon: Phone, label: 'Phone', value: '+977-9800000000', extra: 'Mon–Fri, 9 AM – 6 PM' },
                  { icon: MapPin, label: 'Address', value: 'Butwal, Rupandehi, Nepal', extra: 'Sukhanagar, 32900' },
                  { icon: Clock, label: 'Office Hours', value: 'Sunday – Friday', extra: '9:00 AM – 6:00 PM' },
                ].map(({ icon: Icon, label, value, extra }) => (
                  <div key={label} className="flex items-start gap-4 bg-gray-50 rounded-2xl shadow-sm p-5">
                    <div className="w-11 h-11 bg-green-100 rounded-xl flex items-center justify-center shrink-0"><Icon className="text-green-600" size={22} /></div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wide">{label}</p>
                      <p className="font-semibold text-gray-800">{value}</p>
                      <p className="text-sm text-gray-500">{extra}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MainPage;
