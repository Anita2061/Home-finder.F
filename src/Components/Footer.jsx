import { MapPin, Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white text-lg font-bold mb-4">Room Finder</h3>
          <p className="text-sm leading-relaxed">
            Find rooms, flats, and apartments across Butwal and Rupandehi. Direct owner contact, no broker needed.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#home" className="hover:text-green-400 transition">Home</a></li>
            <li><a href="#about" className="hover:text-green-400 transition">About</a></li>
            <li><a href="#services" className="hover:text-green-400 transition">Services</a></li>
            <li><a href="#contact" className="hover:text-green-400 transition">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">For Users</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/add-room" className="hover:text-green-400 transition">List a Property</a></li>
            <li><a href="/saved" className="hover:text-green-400 transition">Saved Rooms</a></li>
            <li><a href="/login" className="hover:text-green-400 transition">Login</a></li>
            <li><a href="/signup" className="hover:text-green-400 transition">Sign Up</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-green-400" />
              <span>Butwal, Rupandehi, Nepal</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="shrink-0 text-green-400" />
              <a href="mailto:support@roomfinder.com" className="hover:text-green-400 transition">support@roomfinder.com</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0 text-green-400" />
              <a href="tel:+9779800000000" className="hover:text-green-400 transition">+977-9800000000</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} Room Finder. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
