import React from 'react';

const ServiceCard = ({ title, image, description }) => {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg">
      <img src={image} alt={title} className="w-full h-40 object-cover mb-2" />
      <h2 className="text-lg font-bold mb-1">{title}</h2>
      <p className="text-sm text-gray-600 mb-2">{description}</p>
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Book Now</button>
    </div>
  );
};

export default ServiceCard;