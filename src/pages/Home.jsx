import React from 'react';
import ServiceCard from '../components/ServiceCard';

const services = [
  { title: 'AC Repair', image: '/public/ac.JPEG', description: 'Cooling solutions for your comfort.' },
  { title: 'Electrician', image: '/public/Electric.jpeg', description: 'All kinds of electrical work.' },
  { title: 'House Cleaning', image: '/public/House_Clean.jpg', description: 'Sparkling clean homes.' },
  { title: 'Plumbing', image: '/public/plumbing.jpg', description: 'Leak fixes and pipe repairs.' }
];

const Home = () => (
  <div>
    <section className="text-center mb-6">
      <h2 className="text-3xl font-bold">Welcome to VServices</h2>
      <p className="mt-2 text-gray-600">Your trusted partner for household services</p>
    </section>
    <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
      {services.map((service, index) => (
        <ServiceCard
          key={index}
          title={service.title}
          image={service.image}
          description={service.description}
        />
      ))}
    </section>
  </div>
);

export default Home;
