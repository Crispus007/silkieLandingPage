import { useState } from "react";

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white/80 p-4 relative z-50">
      {/* Main Navbar Bar */}
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        
        {/* 1. Logo Section */}
        <div className="w-32 md:w-48">
          <img src="IMAGES/LOGO.png" alt="Logo" className="h-12 md:h-16 w-auto" />
        </div>

        {/* 2. Desktop Links (Hidden on mobile/tablet) */}
        <ul className="hidden lg:flex items-center space-x-8">
          <li><a href="#" className="text-green-700 hover:text-gray-300 font-medium transition-colors">Home</a></li>
          <li><a href="#" className="text-green-700 hover:text-gray-300 font-medium transition-colors">About Us</a></li>
          <li><a href="#" className="text-green-700 hover:text-gray-300 font-medium transition-colors">Shop</a></li>
          <li><a href="#" className="text-green-700 hover:text-gray-300 font-medium transition-colors">Gallery</a></li>
          <li><a href="#" className="text-green-700 hover:text-gray-300 font-medium transition-colors">Reviews</a></li>
          <li><a href="#" className="text-green-700 hover:text-gray-300 font-medium transition-colors">Blog</a></li>
          <li><a href="#" className="text-green-700 hover:text-gray-300 font-medium transition-colors">Contact</a></li>
        </ul>

        {/* 3. Actions & Hamburger Container */}
        <div className="w-32 md:w-48 flex items-center justify-end space-x-3 md:space-x-4">
          {/* Profile Icon */}
          <a href="#" className="text-white hover:text-gray-300 transition-colors" aria-label="View Profile">
            <div className="h-8 w-8 rounded-full bg-cyan-700 hover:bg-cyan-600 flex items-center justify-center border border-cyan-600 transition-colors">
              <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </div>
          </a>

          {/* Cart Button */}
          <a href="#" className="bg-green-700 text-white hover:bg-green-600 px-4 md:px-5 py-1.5 md:py-2 rounded-full font-medium transition-colors text-sm md:text-base">
            Cart
          </a>

          {/* Hamburger Button (Visible only on mobile/tablet) */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-green-700 hover:text-gray-300 focus:outline-none p-1"
            aria-label="Toggle Menu"
          >
            <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* 4. Mobile Dropdown Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-cyan-800 border-t border-cyan-700 p-4 shadow-xl">
          <ul className="flex flex-col space-y-4">
            <li><a href="#" onClick={() => setIsOpen(false)} className="block text-white hover:text-gray-300 font-medium py-1">Home</a></li>
            <li><a href="#" onClick={() => setIsOpen(false)} className="block text-white hover:text-gray-300 font-medium py-1">About Us</a></li>
            <li><a href="#" onClick={() => setIsOpen(false)} className="block text-white hover:text-gray-300 font-medium py-1">Shop</a></li>
            <li><a href="#" onClick={() => setIsOpen(false)} className="block text-white hover:text-gray-300 font-medium py-1">Gallery</a></li>
            <li><a href="#" onClick={() => setIsOpen(false)} className="block text-white hover:text-gray-300 font-medium py-1">Reviews</a></li>
            <li><a href="#" onClick={() => setIsOpen(false)} className="block text-white hover:text-gray-300 font-medium py-1">Blog</a></li>
            <li><a href="#" onClick={() => setIsOpen(false)} className="block text-white hover:text-gray-300 font-medium py-1">Contact</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
}
