import { useState } from 'react';
import axios from 'axios';

export default function VendorDashboard() {
  const [view, setView] = useState('main'); 
  const [itemName, setItemName] = useState('');
  const [price, setPrice] = useState('');

  const handleAddItem = async () => {
    const token = localStorage.getItem('token');
    await axios.post('http://localhost:5000/api/items', {
      token, name: itemName, price: Number(price), image: 'placeholder.png'
    });
    alert('Item Added');
    setView('main');
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] p-10">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-8 rounded-3xl mb-10 shadow-lg shadow-slate-900/20 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold">Vendor Portal</h2>
            <p className="text-slate-400 mt-2">Manage your products and orders</p>
          </div>
        </div>

        {view === 'main' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button onClick={() => setView('items')} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition text-left group">
              <div className="h-10 w-10 bg-blue-100 rounded-full mb-4 flex items-center justify-center text-blue-600 text-xl font-bold">📦</div>
              <h3 className="text-xl font-bold text-slate-800 group-hover:text-blue-600">Your Items</h3>
              <p className="text-gray-400 text-sm mt-1">View active products</p>
            </button>
            <button onClick={() => setView('add')} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition text-left group">
              <div className="h-10 w-10 bg-green-100 rounded-full mb-4 flex items-center justify-center text-green-600 text-xl font-bold">+</div>
              <h3 className="text-xl font-bold text-slate-800 group-hover:text-green-600">Add New Item</h3>
              <p className="text-gray-400 text-sm mt-1">Upload a new product</p>
            </button>
            <button className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition text-left group">
              <div className="h-10 w-10 bg-purple-100 rounded-full mb-4 flex items-center justify-center text-purple-600 text-xl font-bold">$</div>
              <h3 className="text-xl font-bold text-slate-800 group-hover:text-purple-600">Transactions</h3>
              <p className="text-gray-400 text-sm mt-1">Check your earnings</p>
            </button>
          </div>
        )}

        {view === 'add' && (
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
             <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-slate-800">Add New Product</h3>
                <button onClick={() => setView('main')} className="text-gray-400 hover:text-slate-800">Cancel</button>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Product Name</label>
                    <input 
                      placeholder="e.g. Wedding Decor Set" 
                      className="w-full p-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      onChange={e => setItemName(e.target.value)} 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Price (Rs)</label>
                    <input 
                      placeholder="5000" 
                      className="w-full p-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      onChange={e => setPrice(e.target.value)} 
                    />
                  </div>
                  <button onClick={handleAddItem} className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition">
                    Publish Product
                  </button>
               </div>
               
               {/* Visual Placeholder for Image Upload */}
               <div className="bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 min-h-[200px]">
                  <span className="text-4xl mb-2">📷</span>
                  <span>Upload Image Preview</span>
               </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
}