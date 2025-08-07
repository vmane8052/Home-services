// Pages/ManageServices.jsx
import React, { useState } from 'react';

const ManageServices = () => {
  const [services, setServices] = useState([
    { id: 1, name: "AC Repair" },
    { id: 2, name: "Electrician" },
  ]);

  const [newService, setNewService] = useState('');

  const handleAddService = () => {
    if (newService.trim()) {
      setServices([...services, { id: services.length + 1, name: newService }]);
      setNewService('');
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Manage Services</h1>
      <div className="mb-4 flex">
        <input
          type="text"
          value={newService}
          onChange={(e) => setNewService(e.target.value)}
          className="border p-2 rounded-l w-full"
          placeholder="Add new service"
        />
        <button
          onClick={handleAddService}
          className="bg-blue-600 text-white px-4 rounded-r"
        >
          Add
        </button>
      </div>
      <ul className="space-y-2">
        {services.map(service => (
          <li key={service.id} className="bg-gray-100 p-2 rounded flex justify-between items-center">
            {service.name}
            <button className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ManageServices;
