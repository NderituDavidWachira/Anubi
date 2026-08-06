import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';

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
           
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Contact Info</h3>
          <ul className="space-y-4 text-gray-400 text-sm">
            
            <li className="flex items-center group">
              <Phone className="w-5 h-5 mr-3 text-brand-gold flex-shrink-0 group-hover:text-white transition-colors" />
              <a href="tel:+254119529172" className="hover:text-white transition-colors">
                +254 119 529 172
              </a>
            </li>
            <li className="flex items-center group">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5 mr-3 text-brand-gold flex-shrink-0 group-hover:text-white transition-colors"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12.04 2c-5.514 0-9.98 4.467-9.98 9.98 0 1.76.46 3.478 1.335 4.988L2 22l5.146-1.351a9.95 9.95 0 0 0 4.892 1.246h.004c5.513 0 9.98-4.467 9.98-9.98C21.998 6.467 17.554 2 12.04 2zm0 18.164h-.003a8.147 8.147 0 0 1-4.153-1.137l-.298-.177-3.055.801.815-2.978-.194-.306a8.15 8.15 0 0 1-1.248-4.386c0-4.505 3.665-8.171 8.174-8.171 4.502 0 8.166 3.665 8.166 8.171 0 4.506-3.664 8.183-8.204 8.183z"/>
              </svg>
              <a
                href="https://wa.me/254119529172"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Chat on WhatsApp
              </a>
            </li>
            <li className="flex items-center group">
              <Mail className="w-5 h-5 mr-3 text-brand-gold flex-shrink-0 group-hover:text-white transition-colors" />
              <a href="mailto:info@anubifoundation.org" className="hover:text-white transition-colors">
                info@anubifoundation.org
              </a>
            </li>
            <li className="flex items-center group">
              <Mail className="w-5 h-5 mr-3 text-brand-gold flex-shrink-0 group-hover:text-white transition-colors" />
              <a href="mailto:anubifoundationcbo@gmail.com" className="hover:text-white transition-colors">
                anubifoundationcbo@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>
    
      <div className="relative z-10 text-center mt-12 pt-8 border-t border-gray-800 text-gray-500 text-sm flex flex-col items-center">
        <p className="mb-2">
          &copy; {new Date().getFullYear()} Anubi Foundation. All Rights Reserved.
        </p>
        
        <p className="text-xs">
            Designed by{' '}
            <a 
                href="https://ryantech.co.ke" 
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