import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  return (
    <nav className="w-full bg-white shadow-md px-6 py-3 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold flex items-center gap-1">
        <span className="text-red-500">H</span>
        <span className="text-yellow-500">o</span>
        <span className="text-green-600">m</span>
        <span className="text-blue-500">e</span>
        <span className="text-red-500 ml-1">S</span>
        <span className="text-yellow-500">e</span>
        <span className="text-green-600">r</span>
        <span className="text-blue-500">v</span>
        <span className="text-indigo-500">i</span>
        <span className="text-pink-500">c</span>
        <span className="text-red-400">e</span>
        <span className="text-yellow-400">s</span>
      </Link>

      <div className="flex gap-5 text-sm font-medium items-center">
        <Link to="/" className={location.pathname === "/" ? "text-teal-600" : "text-gray-600 hover:text-teal-600"}>Home</Link>
        <Link to="/services" className="text-gray-600 hover:text-teal-600">Services</Link>
        <Link to="/contact" className="text-gray-600 hover:text-teal-600">Contact</Link>
        <Link to="/story" className={location.pathname === "/story" ? "text-teal-600" : "text-gray-600 hover:text-teal-600"}>Stories</Link>
        <Link to="/login" className={`px-4 py-2 rounded-full text-white bg-teal-600 hover:bg-teal-700 transition ${location.pathname === "/login" ? "opacity-80" : ""}`}>
          Login / Sign Up
        </Link>
      </div>
    </nav>
  );
}
