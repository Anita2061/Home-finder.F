import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br text-green-700 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-black mb-4">Get in Touch</h1>
          <p className="text-lg text-black ">Have a question, feedback, or need help?</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold mb-6">Drop Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="w-full border rounded-xl px-4 py-3 text-sm" />
              <input type="email" placeholder="Your Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="w-full border rounded-xl px-4 py-3 text-sm" />
              <textarea placeholder="Your Message" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required className="w-full border rounded-xl px-4 py-3 text-sm" />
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
                <div key={label} className="flex items-start gap-4 bg-white rounded-2xl shadow-sm p-5">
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
      </section>
    </div>
  );
};

export default Contact;
