import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Mail, Phone } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 w-full z-50">
      
     
      <div className="bg-lime-600 text-white py-2 text-xs md:text-sm transition-colors duration-300 border-b border-green-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-center md:justify-end items-center gap-2 md:gap-6 md:space-x-6">
          <div className="flex items-center hover:text-lime-300 transition cursor-pointer">
            <Mail className="w-4 h-4 mr-2" />
            <span>info@anubifoundation.org</span>
          </div>
          <div className="flex items-center hover:text-lime-300 transition cursor-pointer">
            <Phone className="w-4 h-4 mr-2" />
            <span>+254119 529 172 / +254710 742 928 </span>
          </div>
        </div>
      </div>

      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20"> 
            
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-3 group">
                <img 
                  src="/images/logo.jpeg" 
                  alt="Anubi Foundation Logo" 
                  className="h-14 w-auto object-contain" 
                />
              
                <div className="flex flex-col justify-center leading-none">
               
                  <span className="text-lime-600 font-extrabold text-2xl tracking-tight group-hover:text-lime-500 transition-colors uppercase" style={{ fontFamily: 'Arial, sans-serif' }}>
                    ANUBI
                  </span>
                
                  <span className="text-black font-bold text-[0.65rem] tracking-[0.25em] uppercase">
                    FOUNDATION
                  </span>
                  <span className="text-lime-600 font-extrabold text-2xl tracking-tight group-hover:text-lime-500 transition-colors uppercase" style={{ fontFamily: 'Arial, sans-serif' }}>
                    CBO
                  </span>
                </div>
              </Link>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-700 hover:text-lime-600 font-bold transition-colors">Home</Link>
              <Link to="/about" className="text-gray-700 hover:text-lime-600 font-medium transition-colors">About Us</Link>
              <Link to="/programs" className="text-gray-700 hover:text-lime-600 font-medium transition-colors">Programs</Link>
              <Link to="/Form" className="text-gray-700 hover:text-lime-600 font-medium transition-colors">Join Us</Link>
              
              {/* Button matches the ANUBI Lime Green */}
              <Link to="/contact" className="bg-lime-600 text-white font-bold px-6 py-2.5 rounded-full hover:bg-lime-700 transition shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                Get Involved
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 p-2 hover:text-lime-600 transition">
                {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div className="md:hidden bg-white pb-6 px-4 shadow-xl border-t border-gray-100 animate-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col space-y-2 mt-4">
              <Link to="/" onClick={() => setIsOpen(false)} className="text-gray-800 font-medium py-3 border-b border-gray-100 hover:text-lime-600 hover:pl-2 transition-all">Home</Link>
              <Link to="/about" onClick={() => setIsOpen(false)} className="text-gray-800 font-medium py-3 border-b border-gray-100 hover:text-lime-600 hover:pl-2 transition-all">About Us</Link>
              <Link to="/programs" onClick={() => setIsOpen(false)} className="text-gray-800 font-medium py-3 border-b border-gray-100 hover:text-lime-600 hover:pl-2 transition-all">Programs</Link>
              <Link to="/contact" onClick={() => setIsOpen(false)} className="mt-4 bg-lime-600 text-white text-center font-bold py-3 rounded-lg hover:bg-lime-700 shadow-md">
                Get Involved
              </Link>
              <Link to="/Form" onClick={() => setIsOpen(false)} className="mt-4 bg-lime-600 text-white text-center font-bold py-3 rounded-lg hover:bg-lime-700 shadow-md">
                Join Us
              </Link>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;