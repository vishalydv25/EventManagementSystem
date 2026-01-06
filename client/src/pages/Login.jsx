import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/login', { userId, password });
      if (res.data.status === 'ok') {
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('role', res.data.role);
        
        if (res.data.role === 'admin') navigate('/admin');
        else if (res.data.role === 'vendor') navigate('/vendor');
        else navigate('/user');
      } else {
        alert(res.data.error);
      }
    } catch (err) { alert('Connection Error'); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f3f4f6]">
      <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-800">Welcome Back</h2>
          <p className="text-gray-400 mt-2">Please enter your details to sign in</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">User ID</label>
            <input 
              type="text" 
              placeholder="Enter your email" 
              className="w-full p-4 bg-gray-50 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              onChange={(e) => setUserId(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              className="w-full p-4 bg-gray-50 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between mt-4">
             <button type="button" className="text-sm text-gray-500 hover:text-blue-600">Cancel</button>
             <button type="submit" className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 shadow-lg shadow-slate-900/20 transition">
               Login
             </button>
          </div>
        </form>
        
        <p className="text-center mt-8 text-sm text-gray-400">
          Don't have an account? <a href="/register" className="text-blue-600 font-bold hover:underline">Sign up</a>
        </p>
      </div>
    </div>
  );
}