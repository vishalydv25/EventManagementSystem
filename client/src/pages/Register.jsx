import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [role, setRole] = useState('user'); 
  const [formData, setFormData] = useState({ name: '', email: '', password: '', category: 'Catering' });
  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/register', { ...formData, role });
      if (res.data.status === 'ok') navigate('/login');
      else alert('Error: ' + res.data.error);
    } catch (e) { alert('Registration Failed'); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f3f4f6] p-6">
      <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-lg">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-800">Create Account</h2>
          <p className="text-gray-400 mt-2">Join us as a User or a Vendor</p>
        </div>

        {/* Role Toggle Pills */}
        <div className="flex bg-gray-100 p-1 rounded-xl mb-8">
          <button 
            onClick={() => setRole('user')}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${role === 'user' ? 'bg-white text-slate-800 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
          >
            User
          </button>
          <button 
            onClick={() => setRole('vendor')}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${role === 'vendor' ? 'bg-white text-slate-800 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Vendor
          </button>
        </div>

        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-5">
            <input 
              placeholder="Full Name" 
              className="w-full p-4 bg-gray-50 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={e => setFormData({...formData, name: e.target.value})} 
            />
            <input 
              placeholder="Email Address" 
              className="w-full p-4 bg-gray-50 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={e => setFormData({...formData, email: e.target.value})} 
            />
          </div>

          <input 
            type="password" 
            placeholder="Create Password" 
            className="w-full p-4 bg-gray-50 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={e => setFormData({...formData, password: e.target.value})} 
          />
          
          {role === 'vendor' && (
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
              <label className="block text-xs font-bold text-blue-600 uppercase mb-2 tracking-wide">Vendor Category</label>
              <select 
                className="w-full p-3 bg-white rounded-lg text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={e => setFormData({...formData, category: e.target.value})}
              >
                <option>Catering</option>
                <option>Florist</option>
                <option>Decoration</option>
                <option>Lighting</option>
              </select>
            </div>
          )}

          <button onClick={handleSignup} className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 shadow-lg shadow-slate-900/20 transition mt-4">
            Sign Up
          </button>
        </div>

        <p className="text-center mt-8 text-sm text-gray-400">
          Already have an account? <a href="/login" className="text-blue-600 font-bold hover:underline">Log in</a>
        </p>
      </div>
    </div>
  );
}