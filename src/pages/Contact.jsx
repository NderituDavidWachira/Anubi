import React from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, Mail, Phone, 
  MessageCircle, Heart, Users, Handshake, 
  ArrowRight, CheckCircle2 
} from 'lucide-react';

const Contact = () => {
  const whatsappNumber = "254718626733"; 
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hello%20Anubi%20Foundation,%20I%20would%20like%20to%20get%20involved!`;

  return (
    <div className="font-sans text-gray-800 pt-16">

      <div className="relative py-24 md:py-32 flex items-center justify-center overflow-hidden">
        
        
        <div 
            className="absolute inset-0 bg-cover bg-center" 
            style={{ backgroundImage: "url('/images/slide12.jpg')" }}
        ></div>

        
        <div className="absolute inset-0 bg-green-950/85 mix-blend-multiply"></div>
        
        
        <div className="absolute bottom-0 left-0 w-full h-32 md:h-48 bg-gradient-to-t from-white via-white/60 to-transparent z-20"></div>
        
        {/* Content Layer */}
        <div className="relative z-30 text-center max-w-3xl mx-auto text-white px-4">
           <h4 className="text-lime-400 font-bold uppercase tracking-widest text-xs md:text-sm mb-3">Join The Movement</h4>
           <h1 className="text-3xl md:text-5xl font-extrabold mb-4 font-montserrat drop-shadow-lg leading-tight">
             Get Involved & <br/> Make a Difference
           </h1>
           <p className="text-lg text-gray-100 max-w-xl mx-auto font-light drop-shadow-sm">
             Whether you want to volunteer, partner, or donate, your support helps us build a resilient and empowered community in Kenya.
           </p>
        </div>
      </div>

      {/* ================= HOW YOU CAN HELP ================= */}
      {/* -mt-10 to pull it slightly into the fade area if desired, or just keep padding */}
      <div className="pt-6 pb-20 px-4 max-w-6xl mx-auto relative z-30">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 font-montserrat mb-4">How You Can Help</h2>
          <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
            We believe in the power of collective action. Here are three impactful ways you can contribute to our mission.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Volunteer Card */}
          <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:border-green-600 transition-all duration-300 group">
            <div className="w-12 h-12 bg-lime-50 rounded-full flex items-center justify-center text-green-700 mb-5 group-hover:bg-green-700 group-hover:text-white transition-colors">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">Become a Volunteer</h3>
            <p className="text-sm text-gray-600 mb-5 leading-relaxed">
              Share your skills and time. We need mentors for youth, sports coaches, and professionals to help with community training.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-gray-500">
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-lime-600 mr-2 flex-shrink-0"/> Sports Coaching</li>
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-lime-600 mr-2 flex-shrink-0"/> Academic Mentorship</li>
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-lime-600 mr-2 flex-shrink-0"/> Event Organizing</li>
            </ul>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="text-green-700 font-bold text-sm flex items-center hover:text-green-900 transition">
              Apply to Volunteer <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </div>

          {/* Partner Card */}
          <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:border-lime-500 transition-all duration-300 group">
            <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-lime-600 mb-5 group-hover:bg-lime-600 group-hover:text-white transition-colors">
              <Handshake className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">Partner With Us</h3>
            <p className="text-sm text-gray-600 mb-5 leading-relaxed">
              Are you a corporate body, school, or NGO? Let's collaborate on projects that align with your CSR goals and our community needs.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-gray-500">
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-lime-500 mr-2 flex-shrink-0"/> School Partnerships</li>
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-lime-500 mr-2 flex-shrink-0"/> Corporate CSR</li>
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-lime-500 mr-2 flex-shrink-0"/> Joint Advocacy</li>
            </ul>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="text-lime-600 font-bold text-sm flex items-center hover:text-lime-800 transition">
              Discuss Partnership <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </div>

          {/* Donate Card */}
          <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:border-green-800 transition-all duration-300 group">
            <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-800 mb-5 group-hover:bg-green-800 group-hover:text-white transition-colors">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">Make a Donation</h3>
            <p className="text-sm text-gray-600 mb-5 leading-relaxed">
              Your financial support goes directly to school fees for orphans, sanitary kits for girls, and sports equipment for local teams.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-gray-500">
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-green-700 mr-2 flex-shrink-0"/> School Fees & Bursaries</li>
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-green-700 mr-2 flex-shrink-0"/> Sanitary Towels</li>
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-green-700 mr-2 flex-shrink-0"/> Sports Equipment</li>
            </ul>
            <Link to="/Donate" className="text-green-800 font-bold text-sm flex items-center hover:text-green-950 transition">
              Donate Now <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* ================= CONTACT & LOCATION SECTION ================= */}
      <div className="bg-gray-50 pt-6 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
            
            {/* Left: Contact Info */}
            <div className="p-8 md:p-10 md:w-3/5 flex flex-col justify-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 font-montserrat">Visit Our Headquarters</h2>
              
              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start">
                  <div className="bg-lime-50 p-2 rounded-lg text-green-700 mr-4 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">Physical Location</h3>
                    <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                      Dunga Comprehensive School,<br />
                      East Kochieng, North Kanyamwa,<br />
                      Kologi Ward, Ndhiwa Constituency,<br />
                      Homa Bay - Mbita Road.
                    </p>
                    <p className="text-gray-500 text-xs mt-2 italic">P.O Box 266-40300, Homa Bay</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start">
                  <div className="bg-green-50 p-2 rounded-lg text-green-800 mr-4 flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">Email Us</h3>
                    <p className="text-sm text-gray-600 mt-1">anubifoundationcbo@gmail.com</p>
                    <p className="text-sm text-gray-600">info@anubifoundation.org</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start">
                  <div className="bg-lime-50 p-2 rounded-lg text-lime-600 mr-4 flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">Call Us</h3>
                    <p className="text-sm text-gray-600 mt-1">+254 718 626 733</p>
                    <p className="text-sm text-gray-600">+254 712 390 515</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: WhatsApp CTA with Background Image */}
            <div 
              className="relative md:w-2/5 p-8 md:p-10 flex flex-col justify-center items-center text-center text-white bg-cover bg-center" 
              style={{ backgroundImage: "url('/images/slide13.jpg')" }}
            >
               {/* Overlay - Updated to Green Theme */}
               <div className="absolute inset-0 bg-green-900/90 mix-blend-multiply"></div>

               <div className="relative z-10 flex flex-col items-center">
                 <div className="bg-white/20 p-3 rounded-full mb-4 backdrop-blur-sm">
                   <MessageCircle className="w-8 h-8 text-white" />
                 </div>
                 
                 <h3 className="text-xl font-bold mb-3">Chat with us directly!</h3>
                 <p className="text-green-100 text-sm mb-6 max-w-xs leading-relaxed">
                   Have a quick question or want to get involved immediately? Send us a message on WhatsApp.
                 </p>
                 
                 <a 
                   href={whatsappLink}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="inline-flex items-center bg-lime-600 text-white font-bold text-sm py-3 px-6 rounded-full hover:bg-lime-700 transition shadow-md transform hover:-translate-y-0.5"
                 >
                   <MessageCircle className="mr-2 w-4 h-4" />
                   Chat on WhatsApp
                 </a>
               </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default Contact;