import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => setShowPassword(!showPassword);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white rounded-md shadow-md p-8 w-full max-w-md border">
        <h1 className="text-2xl font-semibold mb-2">Log in</h1>
        <p className="mb-6 text-sm text-gray-600">
          Need an account?{' '}
          <Link to="/register" className="text-teal-700 font-medium">Create an account</Link>
        </p>

        <form>
          <label className="block text-sm font-medium mb-1">Username or Email</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded px-3 py-2 mb-4"
            placeholder=""
          />

          <label className="block text-sm font-medium mb-1">Password</label>
          <div className="relative mb-4">
            <input
              type={showPassword ? 'text' : 'password'}
              className="w-full border border-gray-300 rounded px-3 py-2 pr-10"
            />
            <button
              type="button"
              onClick={togglePassword}
              className="absolute right-3 top-2 text-gray-500 text-sm"
            >
              {showPassword ? (
                <><EyeOff size={16} className="inline" /> Hide</>
              ) : (
                <><Eye size={16} className="inline" /> Show</>
              )}
            </button>
          </div>

          <div className="flex items-center mb-4">
            <input type="checkbox" id="remember" className="mr-2" />
            <label htmlFor="remember" className="text-sm">Keep me logged in</label>
          </div>

          <button className="w-full bg-teal-700 hover:bg-teal-800 text-white py-2 rounded-md font-medium">
            Log in
          </button>

          <div className="mt-4 text-sm text-teal-700 space-y-1">
            <p><a href="#" className="hover:underline">Forgot username?</a> <a href="#" className="hover:underline ml-4">Forgot password?</a></p>
            <p><a href="#" className="hover:underline">Can't log in?</a></p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
