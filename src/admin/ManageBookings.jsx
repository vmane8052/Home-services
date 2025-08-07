// Pages/ManageBookings.jsx
import React from 'react';

const ManageBookings = () => {
  const bookings = [
    { id: 1, customer: "Rahul", service: "AC Repair", date: "2025-08-10" },
    { id: 2, customer: "Sneha", service: "Plumber", date: "2025-08-11" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Manage Bookings</h1>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Customer</th>
            <th className="p-2 border">Service</th>
            <th className="p-2 border">Date</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(b => (
            <tr key={b.id}>
              <td className="p-2 border">{b.id}</td>
              <td className="p-2 border">{b.customer}</td>
              <td className="p-2 border">{b.service}</td>
              <td className="p-2 border">{b.date}</td>
              <td className="p-2 border">
                <button className="bg-green-500 text-white px-2 py-1 mr-2 rounded">Approve</button>
                <button className="bg-red-500 text-white px-2 py-1 rounded">Reject</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageBookings;
