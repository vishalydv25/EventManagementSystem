import { useState } from 'react';
import axios from 'axios';

export default function AdminDashboard() {
  const [vendorEmail, setVendorEmail] = useState('');
  const [duration, setDuration] = useState('6 months');

  const updateMembership = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/admin/membership', { vendorEmail, duration });
      if(res.data.status === 'ok') alert('✅ Membership Updated Successfully');
      else alert('❌ Error: ' + res.data.error);
    } catch(e) { alert('Connection failed'); }
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] p-10">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Admin Console</h2>
        <p className="text-gray-500 mb-8">System maintenance and user management</p>
        
        <div className="bg-white p-8 rounded-3xl shadow-sm">
          <div className="flex items-center space-x-3 mb-6 border-b border-gray-100 pb-4">
            <div className="h-10 w-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">⚙️</div>
            <h3 className="text-xl font-bold text-slate-800">Membership Maintenance</h3>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Target Vendor Email</label>
              <input 
                className="w-full p-4 bg-gray-50 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="vendor@example.com"
                value={vendorEmail} 
                onChange={(e) => setVendorEmail(e.target.value)} 
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-3">Extend Duration</label>
              <div className="grid grid-cols-3 gap-4">
                {['6 months', '1 year', '2 years'].map((opt) => (
                  <label key={opt} className={`cursor-pointer border-2 rounded-xl p-4 text-center transition ${duration === opt ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-100 hover:border-gray-300'}`}>
                    <input 
                      type="radio" 
                      name="dur" 
                      value={opt} 
                      className="hidden" 
                      checked={duration === opt} 
                      onChange={() => setDuration(opt)} 
                    />
                    <span className="font-bold text-sm">{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            <button onClick={updateMembership} className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition">
              Update Membership
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}