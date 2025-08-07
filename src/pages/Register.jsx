import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Registering:', formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white rounded-md shadow-md p-8 w-full max-w-md border">
        <h1 className="text-2xl font-semibold mb-2">Create an account</h1>
        <p className="mb-6 text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-teal-700 font-medium">Log in here</Link>
        </p>

        <form onSubmit={handleSubmit}>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            name="name"
            className="w-full border border-gray-300 rounded px-3 py-2 mb-4"
            value={formData.name}
            onChange={handleChange}
          />

          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            className="w-full border border-gray-300 rounded px-3 py-2 mb-4"
            value={formData.email}
            onChange={handleChange}
          />

          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            name="password"
            className="w-full border border-gray-300 rounded px-3 py-2 mb-4"
            value={formData.password}
            onChange={handleChange}
          />

          <button
            type="submit"
            className="w-full bg-teal-700 hover:bg-teal-800 text-white py-2 rounded-md font-medium"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;