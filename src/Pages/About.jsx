import { Shield, Users, Building2, Award } from 'lucide-react';

const stat = [
  { label: 'Properties Listed', value: '100+' },
  { label: 'Happy Tenants', value: '200+' },
  { label: 'Verified Owners', value: '50+' },
  { label: 'Areas Covered', value: 'Rupandehi' },
];

const About = () => (
  <div className="min-h-screen bg-gray-50">
    <section className="bg-gradient-to-br from-green-700 via-green-600 to-green-800 text-white py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-black mb-4">About Room Finder</h1>
        <p className="text-lg text-green-100 max-w-2xl mx-auto">Find rooms, flats, and apartments across Butwal and Rupandehi — easy and reliable.</p>
      </div>
    </section>

    <section className="max-w-6xl mx-auto px-4 -mt-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stat.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <p className="text-3xl font-black text-green-600">{s.value}</p>
            <p className="text-sm text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="max-w-6xl mx-auto px-4 py-20">
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { icon: Building2, title: 'Our Mission', desc: 'Helping people in Butwal and Rupandehi find reliable rooms, flats, and apartments easily.' },
          { icon: Shield, title: 'Trusted Listings', desc: 'All listings are verified. Browse with confidence and connect directly with property owners.' },
          { icon: Users, title: 'Community First', desc: 'We focus on building a community of satisfied tenants and responsible owners — supporting every step.' },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="bg-white rounded-2xl shadow-md p-8 text-center ">
            <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-5"><Icon className="text-green-600" size={28} /></div>
            <h3 className="text-xl font-bold mb-3">{title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="bg-white py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <Award className="mx-auto mb-4 text-green-600" size={40} />
        <h2 className="text-3xl font-black mb-4">Why Choose Us?</h2>
        <div className="grid md:grid-cols-2 gap-6 text-left mt-8">
          {['Direct Owner Contact — no broker needed', 'Verified & Accurate Listings', 'Search by Location, Type & Budget', 'List for Free & Rent for Free'].map((item) => (
            <div key={item} className="flex items-center gap-3 bg-green-50 rounded-xl px-5 py-4"><Shield className="text-green-600 shrink-0" size={20} /><span className="text-gray-700">{item}</span></div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default About;
