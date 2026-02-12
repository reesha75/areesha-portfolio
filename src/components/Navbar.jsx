import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiMenuAlt3, HiX, HiSun, HiMoon } from 'react-icons/hi';

const Navbar = ({ darkMode, setDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  
  return (
    <nav className="fixed w-full flex justify-center top-6 z-50 px-4">
      {/* Main Container */}
      <div className="bg-gray-100/80 dark:bg-[#1a1a1a]/90 backdrop-blur-md px-6 py-2 rounded-full flex items-center gap-6 shadow-2xl border border-gray-200 dark:border-gray-800 max-md:w-full max-md:justify-between transition-all duration-300">
        
        {/* Logo */}
        <div className="text-xl font-bold dark:text-white text-black">
          Portfolio<span className="text-orange-500"></span>
        </div>

        {/* Desktop Menu Links */}
        <ul className="hidden md:flex gap-6 items-center text-sm font-medium">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link 
                to={link.path} 
                className="text-gray-600 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-500 transition-colors"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Action Buttons (Theme Toggle + Hire Me) */}
        <div className="flex items-center gap-4">
          
          {/* Theme Toggle Button */}
          <button 
         onClick={() => {
        console.log("Toggle clicked!"); // Check karne ke liye console check karein
         setDarkMode(!darkMode);
  }}
  className="relative z-50 p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-yellow-600 dark:text-yellow-400 cursor-pointer active:scale-90 transition-all"
>
  {darkMode ? <HiSun size={18} /> : <HiMoon size={18} />}
</button>

          {/* Hire Me Button (Redirects to Contact) */}
          <Link 
            to="/contact" 
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full text-sm font-bold hidden md:block transition-all hover:shadow-[0_0_20px_rgba(234,88,12,0.4)] active:scale-95"
          >
            Hire Me
          </Link>

          {/* Mobile Menu Toggle Icon */}
          <button className="md:hidden text-2xl dark:text-white text-black" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar/Menu */}
      {isOpen && (
        <div className="absolute top-20 left-4 right-4 bg-white dark:bg-[#1a1a1a] rounded-2xl p-6 flex flex-col gap-4 md:hidden border border-gray-200 dark:border-gray-800 shadow-xl animate-in fade-in zoom-in duration-300">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              onClick={() => setIsOpen(false)} 
              className="text-lg border-b border-gray-100 dark:border-gray-800 pb-2 hover:text-orange-500 transition-colors"
            >
              {link.name}
            </Link>
          ))}
          {/* Mobile View Hire Me Button */}
          <Link 
            to="/contact" 
            onClick={() => setIsOpen(false)}
            className="bg-orange-500 text-white text-center py-3 rounded-xl font-bold"
          >
            Hire Me
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;