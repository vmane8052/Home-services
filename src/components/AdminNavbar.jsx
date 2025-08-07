import React from 'react';
import { Link } from 'react-router-dom';

const AdminNavbar = () => {
  return (
    <nav className="bg-gray-800 text-white p-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="text-xl font-bold">Admin Panel</div>
        <ul className="flex space-x-6">
          <li>
            <Link to="/admin/dashboard" className="hover:text-blue-400">
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/admin/users" className="hover:text-blue-400">
              Manage Users
            </Link>
          </li>
          <li>
            <Link to="/admin/services" className="hover:text-blue-400">
              Manage Services
            </Link>
          </li>
          <li>
            <Link to="/admin/bookings" className="hover:text-blue-400">
              Manage Bookings
            </Link>
          </li>
        </ul>
        <div>
          <button className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;
