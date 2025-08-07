import React from 'react';
import ServiceCard from '../components/ServiceCard';

const dummyServices = [
  { title: 'AC Repair', image: '/public/ac.JPEG', description: 'Cooling solutions for your comfort.' },
  { title: 'Electrician', image: '/public/Electric.jpeg', description: 'All kinds of electrical work.' },
  { title: 'House Cleaning', image: '/public/House_Clean.jpg', description: 'Sparkling clean homes.' },
  { title: 'Plumbing', image: '/public/plumbing.jpg', description: 'Leak fixes and pipe repairs.' }
];

const Services = () => (
  <div>
    <h2 className="text-2xl font-semibold mb-4">Our Services</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
      {dummyServices.map((service, index) => (
        <ServiceCard
          key={index}
          title={service.title}
          image={service.image}
          description={service.description}
        />
      ))}
    </div>
  </div>
);

export default Services;
