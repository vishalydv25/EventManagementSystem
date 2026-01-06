import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f3f4f6] flex flex-col items-center justify-center p-6">
      <div className="text-center max-w-2xl mb-12">
        <h1 className="text-5xl font-extrabold text-slate-800 mb-4 tracking-tight">
          Event<span className="text-blue-600">Pro</span> System
        </h1>
        <p className="text-xl text-gray-500">
          The all-in-one solution for vendors, admins, and event planners.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        {/* Login Card */}
        <Link to="/login" className="group bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition transform hover:-translate-y-1 border border-transparent hover:border-blue-100">
          <div className="h-14 w-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:bg-blue-600 group-hover:text-white transition">
            🔑
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Login</h2>
          <p className="text-gray-400">Access your dashboard to manage events, products, or system settings.</p>
        </Link>

        {/* Register Card */}
        <Link to="/register" className="group bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition transform hover:-translate-y-1 border border-transparent hover:border-green-100">
          <div className="h-14 w-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:bg-green-600 group-hover:text-white transition">
            ✨
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Register</h2>
          <p className="text-gray-400">New here? Create a Vendor or User account to get started today.</p>
        </Link>
      </div>
    </div>
  );
}