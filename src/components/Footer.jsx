import React from 'react';
import { MapPin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-black text-white pt-16 pb-8 font-sans overflow-hidden">
      
      {/* --- BACKGROUND IMAGE --- */}
      {/* Ensure '/images/slide13.jpg' exists in your public folder, or swap for another image */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center z-0"
        style={{ backgroundImage: "url('/images/Image7.jpeg')" }} 
      ></div>

      {/* --- DARK OVERLAY --- */}
      {/* bg-black/85 = Black color with 85% opacity. 
          If you want the image more visible, change to bg-black/80 or bg-black/75 */}
      <div className="absolute inset-0 bg-black/90 z-0"></div>

      {/* --- CONTENT --- */}
      {/* relative z-10 ensures text sits ON TOP of the image and overlay */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-10">
        
        {/* Column 1: About */}
        <div>
          <h3 className="text-xl font-bold text-brand-gold mb-6 uppercase tracking-wider">Anubi Foundation</h3>
          <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
            Empowering communities in Kenya through sports, education, advocacy, and sustainable development. We believe in a future where every youth has the opportunity to thrive.
          </p>
        </div>
        
        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Quick Links</h3>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li>
                <a href="/about" className="hover:text-brand-gold transition-colors duration-200 block">Our Values</a>
            </li>
            <li>
                <a href="/programs" className="hover:text-brand-gold transition-colors duration-200 block">Our Programs</a>
            </li>
            <li>
                <a href="/contact" className="hover:text-brand-gold transition-colors duration-200 block">Contact Us</a>
            </li>
            <li>
                <a href="/news" className="hover:text-brand-gold transition-colors duration-200 block">Latest News</a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div>
          <h3 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Contact Info</h3>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="flex items-start group">
              <MapPin className="w-5 h-5 mr-3 text-brand-gold flex-shrink-0 mt-0.5 group-hover:text-white transition-colors" />
              <span className="leading-relaxed">
                Dunga Comprehensive School,<br /> 
                East Kochieng, Homa Bay County,<br /> 
                Kenya
              </span>
            </li>
            <li className="flex items-center group">
              <Mail className="w-5 h-5 mr-3 text-brand-gold flex-shrink-0 group-hover:text-white transition-colors" />
              <a href="mailto:info@anubifoundation.org" className="hover:text-white transition-colors">
                info@anubifoundation.org
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* --- COPYRIGHT & CREDITS --- */}
      <div className="relative z-10 text-center mt-12 pt-8 border-t border-gray-800 text-gray-500 text-sm flex flex-col items-center">
        <p className="mb-2">
          &copy; {new Date().getFullYear()} Anubi Foundation. All Rights Reserved.
        </p>
        
        <p className="text-xs">
            Designed by{' '}
            <a 
                href="https://website.ryantech.co.ke" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-brand-gold hover:text-white font-semibold transition-colors duration-300"
            >
                Ryantech Solutions
            </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;