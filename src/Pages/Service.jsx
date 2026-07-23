import { Search, Home, BadgeCheck, PhoneCall, Building2, List } from 'lucide-react';

const services = [
  { icon: Search, title: 'Find Rooms', desc: 'Browse verified rooms, flats, and apartments across Butwal and Rupandehi. Filter by location, type, and budget.' },
  { icon: List, title: 'List Your Property', desc: 'Owners can list their properties for free. Add photos, set a price, and connect directly with tenants.' },
  { icon: BadgeCheck, title: 'Verified Listings', desc: 'Every listing goes through a verification process — accurate details, no spam posts, no wasted visits.' },
  { icon: PhoneCall, title: 'Direct Contact', desc: 'Get the owner\'s contact number instantly. No broker, no commission — direct communication.' },
  { icon: Home, title: 'All Property Types', desc: 'Room, flat, apartment — find all types of rental properties in Butwal and Rupandehi.' },
  { icon: Building2, title: 'Rupandehi Focus', desc: 'We are focused only on Butwal and Rupandehi district — easy for students and professionals alike.' },
];

const Service = () => (
  <div className="min-h-screen bg-gray-50">
    <section className=" text-green-700 py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-black mb-4">Our Services</h1>
      </div>
    </section>

    <section className="max-w-6xl mx-auto ">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="bg-white rounded-2xl shadow-md p-6 ">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4"><Icon className="text-green-600" size={24} /></div>
            <h3 className="text-lg font-bold mb-2">{title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export default Service;
