import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Home, Search } from 'lucide-react';

const API = 'http://localhost:5000/api/auth';

const SignUp = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'client' });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) { setError('Full Name is required'); return; }
    if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)) { setError('Enter a valid email address'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true); setError('');
    try {
      const res = await fetch(`${API}/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        window.dispatchEvent(new Event('userLogin'));
        navigate('/');
      } else { setError(data.message); }
    } catch { setError('Network error. Make sure the backend server is running.'); } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold text-green-800 mb-6 text-center">Create Account</h2>
        {error && <div className="mb-4 p-3 bg-red-50 border text-red-700 text-sm rounded-md">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2 border rounded-md" required />
          <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-2 border rounded-md" required />
          <div className="relative">
            <input type={show ? 'text' : 'password'} placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full px-4 py-2 pr-10 border rounded-md" required />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">{show ? <EyeOff size={20} /> : <Eye size={20} />}</button>
          </div>

          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">I am a...</p>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" onClick={() => setForm({ ...form, role: 'client' })} className={`flex items-center justify-center gap-2 border-2 rounded-lg px-4 py-3 text-sm font-semibold transition ${form.role === 'client' ? 'border-green-600 bg-green-50 text-green-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
                <Search size={18} /> Client
              </button>
              <button type="button" onClick={() => setForm({ ...form, role: 'owner' })} className={`flex items-center justify-center gap-2 border-2 rounded-lg px-4 py-3 text-sm font-semibold transition ${form.role === 'owner' ? 'border-green-600 bg-green-50 text-green-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
                <Home size={18} /> Owner
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-1.5">{form.role === 'client' ? 'Looking for a place to rent' : 'Listing properties for rent'}</p>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-green-600 text-white font-medium py-2 rounded-md hover:bg-green-700 disabled:opacity-50">{loading ? 'Creating account...' : 'Create Account'}</button>
        </form>

        <p className="mt-4 text-center text-sm">Already have an account? <Link to="/login" className="text-green-600 hover:underline font-semibold">Login</Link></p>
      </div>
    </div>
  );
};

export default SignUp;
