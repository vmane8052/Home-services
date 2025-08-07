// Pages/AdminDashboard.jsx
import React from 'react';

const AdminDashboard = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-4 shadow rounded">Total Users: 200</div>
        <div className="bg-white p-4 shadow rounded">Total Bookings: 150</div>
        <div className="bg-white p-4 shadow rounded">Total Services: 20</div>
      </div>
    </div>
  );
};

export default AdminDashboard;
