import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
    <h1 className="text-xl font-bold">VServices</h1>
    <div className="space-x-4">
      <Link to="/">Home</Link>
      <Link to="/services">Services</Link>
      <Link to="/booking">Booking</Link>
       <Link to="/dashboard">Dashboard</Link>
      <Link to="/login">Login</Link>
     
    </div>
  </nav>
);

export default Navbar;