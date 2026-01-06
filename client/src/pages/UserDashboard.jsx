import { useEffect, useState } from 'react';
import axios from 'axios';

export default function UserDashboard() {
  const [vendors, setVendors] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/vendors')
      .then(res => setVendors(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-[#f3f4f6] p-8 md:p-12">
      {/* Header Section */}
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">User Dashboard</h2>
          <p className="text-gray-500 mt-1">Manage your events and vendors</p>
        </div>
        
        {/* Navigation Buttons (Styled as Pills) */}
        <div className="flex space-x-3 mt-4 md:mt-0">
          {['Vendors', 'Cart', 'Guest List', 'Order Status'].map((item) => (
             <button key={item} className="bg-white text-slate-600 px-5 py-2 rounded-full font-medium shadow-sm hover:bg-blue-50 hover:text-blue-600 transition">
               {item}
             </button>
          ))}
        </div>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Vendor List Section */}
        <div className="lg:col-span-2">
           <h3 className="text-xl font-bold text-slate-800 mb-6">Available Vendors</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {vendors.length > 0 ? vendors.map(vendor => (
               <div key={vendor._id} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer group">
                 <div className="flex items-center justify-between mb-4">
                    <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-lg">
                      {vendor.name.charAt(0)}
                    </div>
                    <span className="text-xs font-bold bg-green-100 text-green-600 px-2 py-1 rounded-md">Verified</span>
                 </div>
                 <h4 className="font-bold text-lg text-slate-800 group-hover:text-blue-600 transition">{vendor.name}</h4>
                 <p className="text-sm text-gray-500 mt-1">{vendor.category || 'Service Provider'}</p>
                 <button className="mt-4 w-full py-2 bg-gray-50 text-slate-600 text-sm font-bold rounded-xl group-hover:bg-blue-600 group-hover:text-white transition">
                   View Details
                 </button>
               </div>
             )) : (
               <div className="bg-white p-6 rounded-2xl shadow-sm col-span-2 text-center text-gray-400">
                 No vendors found.
               </div>
             )}
           </div>
        </div>

        {/* Side Widget (Mocking the 'Urgent Tasks' from your image) */}
        <div className="h-fit bg-white p-6 rounded-2xl shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 mb-6">Urgent Tasks</h3>
          <ul className="space-y-4">
            <li className="flex items-center p-3 bg-gray-50 rounded-xl">
               <div className="h-3 w-3 bg-red-500 rounded-full mr-3"></div>
               <span className="text-slate-600 text-sm font-medium">Finalize Guest List</span>
            </li>
            <li className="flex items-center p-3 bg-gray-50 rounded-xl">
               <div className="h-3 w-3 bg-orange-500 rounded-full mr-3"></div>
               <span className="text-slate-600 text-sm font-medium">Pay Catering Deposit</span>
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
}