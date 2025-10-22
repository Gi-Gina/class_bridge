"use client";

import { use, useState } from "react";
import  Link  from "next/link";



/*************  ✨ Windsurf Command ⭐  *************/
/**
 * A navigation component that displays a menu on desktop and a mobile menu
 * button on mobile devices. The mobile menu is toggleable and contains
 * links to the home page, courses, features, and about us pages.
 *
 * @example
 * <Navigation />
 *
 * @returns {JSX.Element} A navigation component containing a menu on desktop
/*******  71ff583c-1783-4604-82fa-afd528cc5fb2  *******/
 */

  const [mobileOpen, setMobileOpen] = useState(false);



  return (

    <div>

      <footer className="bg-white p-4 justify-between w-full items-center mr-5 ml-5 mt-5 pl-10 pr-10 
       shadow-[0_20px_50px_rgba(8,_112,_184,_0.7)] 
  transition-all duration-700 hover:shadow-[0_25px_60px_rgba(8,_112,_184,_0.9)] hover:-translate-y-2
  hover:border-cyan-400/40 flex flex-row bg-gradient-to-br from-blue-50 via-indigo-50 to-white m-5 rounded-2xl">

        <div className="text-gray-600 text-2xl font-bold text-classbridge-blue cursor-pointer">

          ClassBridge <span className="text-classbridge-primary">🎓</span>

        </div>

   

        <nav className="hidden md:flex space-x-10">

          <Link href="/" className="text-gray-600 hover:text-blue-700 font-bold transition duration-150">Courses</Link>

          <Link href="/about" className="text-gray-600 hover:text-blue-700 font-bold transition duration-150">Courses</Link>

          <Link href="/about" className="text-gray-600 hover:text-blue-700 font-bold transition duration-150">Features</Link>

          <Link href="/about" className="text-gray-600 hover:text-blue-700 font-bold transition duration-150">About Us</Link>

        </nav>



       
        
        <button className="cursor-pointer bg-gradient-to-r from-blue-700 to-indigo-600 
            hover:from-blue-600 hover:to-cyan-500 text-white font-bold py-3 px-8 rounded-lg 
            shadow-lg hover:shadow-blue-400/40 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300">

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

        <div id="mobile-menu" className="md:hidden bg-white mt-2 rounded-xl shadow-lg ml-5 mb-5">

          <nav className="flex flex-col p-4 space-y-2">

            <a href="#" className="block py-2 text-gray-700 hover:bg-gray-50 rounded-md">Home</a>

            <a href="#" className="block py-2 text-gray-700 hover:bg-gray-50 rounded-md">Courses</a>

            <a href="#" className="block py-2 text-gray-700 hover:bg-gray-50 rounded-md">Features</a>

            <a href="#" className="block py-2 text-gray-700 hover:bg-gray-50 rounded-md">About Us</a>

            <button className="cursor-pointer bg-gradient-to-r from-blue-700 to-indigo-600 
      hover:from-blue-600 hover:to-cyan-500 text-white font-bold py-3 px-8 rounded-lg 
      shadow-lg hover:shadow-blue-400/40 transition-all duration-300 transform hover:scale-101 focus:outline-none focus:ring-4 focus:ring-blue-300">

              Sign In

            </button>

          </nav>

        </div>



       

      )}

    </div>

  );

}