import React from 'react';

const dummyBookings = [
  {
    id: 1,
    service: "AC Repair",
    date: "2025-08-10",
    time: "10:00 AM",
    status: "Confirmed"
  },
  {
    id: 2,
    service: "Plumbing",
    date: "2025-08-15",
    time: "02:30 PM",
    status: "Pending"
  },
  {
    id: 3,
    service: "House Cleaning",
    date: "2025-08-18",
    time: "09:00 AM",
    status: "Cancelled"
  }
];

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Welcome to Your Dashboard</h2>
        <h3 className="text-xl font-semibold mb-4 text-gray-700">Your Bookings</h3>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left text-gray-700">
            <thead className="bg-gray-200 text-gray-700 uppercase text-xs">
              <tr>
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">Service</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Time</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {dummyBookings.map((booking, index) => (
                <tr key={booking.id} className="border-b">
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3">{booking.service}</td>
                  <td className="px-4 py-3">{booking.date}</td>
                  <td className="px-4 py-3">{booking.time}</td>
                  <td className={`px-4 py-3 font-medium ${getStatusColor(booking.status)}`}>
                    {booking.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

function getStatusColor(status) {
  switch (status) {
    case "Confirmed":
      return "text-green-600";
    case "Pending":
      return "text-yellow-600";
    case "Cancelled":
      return "text-red-600";
    default:
      return "text-gray-700";
  }
}

export default Dashboard;
