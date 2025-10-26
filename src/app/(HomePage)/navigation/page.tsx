"use client";

import { use, useState } from "react";
import  Link  from "next/link";

// A navigation component that displays a menu on desktop and a mobile menu
export default function Navigation() {

  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <div className="pr-5 pl-5">
      <div className="bg-white p-4 justify-between w-full items-center mt-5 pl-10 pr-10 
       shadow-[0_-20px_50px_rgba(8,_112,_184,_0.7)] 
       flex flex-row bg-gradient-to-br from-blue-50 via-indigo-50 to-white rounded-2xl">
        <div className="text-blue-700 text-2xl font-bold text-classbridge-blue cursor-pointer">
          <Link href="/">Class<span className="text-yellow-500">Bridge</span> <span >🎓</span></Link>
        </div>
        <nav className="hidden md:flex space-x-10">
          <Link href="/" className="text-gray-600 hover:text-blue-700 font-bold transition duration-150">Home</Link>
          <Link href="/howitwork" className="text-gray-600 hover:text-blue-700 font-bold transition duration-150"> Our Services </Link>
          <Link href="/about" className="text-gray-600 hover:text-blue-700 font-bold transition duration-150">About Us</Link>
          <Link href="/footer" className="text-gray-600 hover:text-blue-700 font-bold transition duration-150">Contacts</Link>
        </nav>
       <Link href="/LogIn">
        <button className="cursor-pointer bg-gradient-to-r from-blue-700 to-indigo-600 
            hover:from-blue-600 hover:to-cyan-500 text-white font-bold py-3 px-8 rounded-lg 
            shadow-lg hover:shadow-blue-400/40 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300">
           Log In
        </button>
        </Link>
 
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
        <div id="mobile-menu" className="md:hidden bg-white mt-2 rounded-xl shadow-lg ml-5 mb-5">
          <nav className="flex flex-col p-4 space-y-2">
            <Link href="/" className="block py-2 text-gray-700 hover:bg-gray-50 rounded-md">Home</Link>
            <Link href="/howitwork" className="block py-2 text-gray-700 hover:bg-gray-50 rounded-md">Our Service</Link>
            <Link href="/about" className="block py-2 text-gray-700 hover:bg-gray-50 rounded-md">About Us</Link>
            <Link href="/footer" className="block py-2 text-gray-700 hover:bg-gray-50 rounded-md">Contacts</Link>
            <Link href="/LogIn">
            <button className="cursor-pointer bg-gradient-to-r from-blue-700 to-indigo-600 
             hover:from-blue-600 hover:to-cyan-500 text-white font-bold py-3 px-8 rounded-lg 
              shadow-lg hover:shadow-blue-400/40 transition-all duration-300 transform hover:scale-101 focus:outline-none focus:ring-4 focus:ring-blue-300">
              Log In
            </button>
          </Link>
          </nav>
        </div>
      )}
    </div>
  );
}