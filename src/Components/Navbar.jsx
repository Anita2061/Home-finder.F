import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogOut, User, Menu, X, Heart, UserCircle } from 'lucide-react';

const sections = ['home', 'about', 'services', 'contact'];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [activeSection, setActiveSection] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const ticking = useRef(false);

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { setUser(null); }
    }
    const handleStorage = () => {
      const s = localStorage.getItem('user');
      try { setUser(s ? JSON.parse(s) : null); } catch { setUser(null); }
    };
    window.addEventListener('storage', handleStorage);
    window.addEventListener('userLogin', handleStorage);
    return () => { window.removeEventListener('storage', handleStorage); window.removeEventListener('userLogin', handleStorage); };
  }, []);

  useEffect(() => {
    if (location.pathname !== '/') { setActiveSection(''); return; }

    const detect = () => {
      const scrollY = window.scrollY + 120;
      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) { current = id; }
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      if (!ticking.current) {
        ticking.current = true;
        requestAnimationFrame(() => { detect(); ticking.current = false; });
      }
    };

    const check = setInterval(() => {
      if (document.getElementById('home')) {
        clearInterval(check);
        detect();
        window.addEventListener('scroll', handleScroll, { passive: true });
      }
    }, 50);

    return () => {
      clearInterval(check);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [location.pathname]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    if (location.pathname !== '/') { navigate(`/#${id}`); return; }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  const linkClass = (id) =>
    `block font-medium text-sm px-3 py-2 rounded-2xl transition ${activeSection === id ? 'bg-green-600 text-white' : 'hover:bg-green-300'}`;

  const canAddRoom = user?.role === 'owner' || user?.role === 'admin';
  const isLoggedIn = !!user;

  const navLinks = (
    <>
      <button onClick={() => scrollTo('home')} className={linkClass('home')}>Home</button>
      <button onClick={() => scrollTo('about')} className={linkClass('about')}>About</button>
      <button onClick={() => scrollTo('services')} className={linkClass('services')}>Services</button>
      <button onClick={() => scrollTo('contact')} className={linkClass('contact')}>Contact</button>
    </>
  );

  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex justify-between h-16 items-center">
        <Link to="/" className="text-2xl font-bold text-green-600" onClick={() => setMenuOpen(false)}>Room Finder</Link>

        <div className="hidden md:flex space-x-4">
          {navLinks}
        </div>

        <div className="hidden md:flex space-x-4 items-center">
          {canAddRoom && <Link to="/add-room" className="bg-green-500 text-white text-sm px-3 py-2 rounded-2xl hover:bg-green-700">Add Rooms</Link>}
          {isLoggedIn ? (
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-sm text-gray-700 font-medium"><User size={16} className="text-green-600" />{user.name}</span>
              <button onClick={handleLogout} className="flex items-center gap-1 text-sm text-red-600 hover:text-red-800 font-medium"><LogOut size={16} />Logout</button>
            </div>
          ) : (
            <Link to="/login" className="bg-black text-white text-sm px-4 py-2 rounded-2xl">Login</Link>
          )}
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-gray-700">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t bg-white px-4 py-4 space-y-3">
          {navLinks}
          <hr className="my-2" />
          {canAddRoom && <Link to="/add-room" onClick={() => setMenuOpen(false)} className="block bg-green-500 text-white text-sm text-center px-3 py-2 rounded-2xl hover:bg-green-700">Add Rooms</Link>}
          {isLoggedIn ? (
            <button onClick={() => { setMenuOpen(false); handleLogout(); }} className="block w-full text-left text-sm text-red-600 hover:text-red-800 font-medium px-3 py-2"><LogOut size={16} className="inline mr-1" />Logout</button>
          ) : (
            <Link to="/login" onClick={() => setMenuOpen(false)} className="block bg-green-500 text-white text-sm text-center px-4 py-2 rounded-2xl hover:bg-green-700">Login</Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
