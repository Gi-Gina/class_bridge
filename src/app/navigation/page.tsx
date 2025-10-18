"use client";
import { use, useState } from "react";

export default function HeroSection() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div>
      <div className="bg-white shadow-lg rounded-xl p-4 flex justify-between items-center mt-5 mr-5 ml-5 ">
        <div className="text-gray-600 text-2xl font-bold text-classbridge-blue cursor-pointer ">
          ClassBridge <span className="text-classbridge-primary">🎓</span>
        </div>
    
        <nav className="hidden md:flex space-x-8">
          <a href="#" className="text-gray-600 hover:text-classbridge-primary font-medium transition duration-150">Home</a>
          <a href="#" className="text-gray-600 hover:text-classbridge-primary font-medium transition duration-150">Courses</a>
          <a href="#" className="text-gray-600 hover:text-classbridge-primary font-medium transition duration-150">Features</a>
          <a href="#" className="text-gray-600 hover:text-classbridge-primary font-medium transition duration-150">About Us</a>
        </nav>

        
        <button className="hidden md:block bg-classbridge-green hover:bg-gray-600 hover:text-white text-gray-600 font-semibold py-2 px-6 rounded-lg shadow-md  transition-transform duration-300 ease-in-out">
          Sign In
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((s) => !s)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu (toggleable) */}
      {mobileOpen && (
        <div id="mobile-menu" className="md:hidden bg-white mt-2 rounded-xl shadow-lg mr-5 ml-5">
          <nav className="flex flex-col p-4 space-y-2">
            <a href="#" className="block py-2 text-gray-700 hover:bg-gray-50 rounded-md">Home</a>
            <a href="#" className="block py-2 text-gray-700 hover:bg-gray-50 rounded-md">Courses</a>
            <a href="#" className="block py-2 text-gray-700 hover:bg-gray-50 rounded-md">Features</a>
            <a href="#" className="block py-2 text-gray-700 hover:bg-gray-50 rounded-md">About Us</a>
            <button className="mt-2 w-full bg-classbridge-green hover:bg-gray-700 hover:text-white text-gray-600 font-semibold py-2 rounded-lg transition duration-200">
              Sign In
            </button>
          </nav>
        </div>

       
      )}
    </div>
  );
}