import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="bg-blue-600 p-4 text-white flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">Event Management System</h1>
      <div className="space-x-4">
        <Link to="/chart" className="bg-blue-800 px-3 py-1 rounded hover:bg-blue-700">CHART</Link>
        <Link to="/" className="hover:underline">Home</Link>
        {localStorage.getItem('token') ? (
           <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
        ) : (
           <Link to="/login" className="bg-green-500 px-3 py-1 rounded">Login</Link>
        )}
      </div>
    </nav>
  );
}