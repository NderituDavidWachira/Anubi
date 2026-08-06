import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram } from 'lucide-react';

// Turns "National Industrial Training Authority (NITA)" into "national-industrial-training-authority-nita"
const slugify = (name) =>
  name
    .toLowerCase()
    .replace(/[()]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const PartnersCarousel = ({ partners }) => {
  const [isPaused, setIsPaused] = useState(false);
  
  const track = [...partners, ...partners];

  return (
    <div
      className="partners-carousel-viewport"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className={`partners-carousel-track ${isPaused ? 'paused' : ''}`}>
        {track.map((partner, idx) => (
          <div key={idx} className="partner-logo-card" title={partner.name}>
            {/* Drop the real logo file in /images/partners/ using this same filename */}
            <img
              src={`/assets/partners/${slugify(partner.name)}.png`}
              alt={partner.name}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextSibling.style.display = 'flex';
              }}
            />
            <div className="partner-logo-placeholder">
              <span>{partner.name}</span>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .partners-carousel-viewport {
          overflow: hidden;
          position: relative;
          width: 100%;
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
          mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
        }

        .partners-carousel-track {
          display: flex;
          align-items: center;
          gap: 20px;
          width: max-content;
          animation: partnersScroll 28s linear infinite;
        }

        .partners-carousel-track.paused {
          animation-play-state: paused;
        }

        @keyframes partnersScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .partner-logo-card {
          flex: 0 0 auto;
          width: 200px;
          height: 110px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 10px;
          transition: all 0.3s ease;
        }

        .partner-logo-card:hover {
          border-color: #eab308;
          box-shadow: 0 8px 20px rgba(0,0,0,0.08);
          transform: translateY(-3px);
        }

        .partner-logo-card img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }

        .partner-logo-placeholder {
          display: none;
          width: 100%;
          height: 100%;
          align-items: center;
          justify-content: center;
          text-align: center;
          background: #f8fafc;
          border-radius: 6px;
        }

        .partner-logo-placeholder span {
          font-size: 0.6875rem;
          font-weight: 600;
          color: #94a3b8;
          line-height: 1.3;
          padding: 0 6px;
        }

        @media (max-width: 768px) {
          .partner-logo-card {
            width: 150px;
            height: 84px;
          }
        }
      `}</style>
    </div>
  );
};

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  
  const slides = [
    {
      image: '/images/slide11.jpg',
      title: "Empowering Communities, Transforming Lives",
      description: "We are creating a ripple effect of change by bridging gaps. Dedicated to promoting social, economic, and environmental well-being for a brighter future."
    },
    {
      image: '/images/slide12.jpg',
      title: "Nurturing Talent Through Sports",
      description: "Providing safe spaces and mentorship for youth to discover their potential, build discipline, and achieve excellence through structured sports programs."
    },
    {
      image: '/images/slide13.jpg',
      title: "Education for a Better Tomorrow",
      description: "Ensuring every child has access to quality learning resources, scholarship opportunities, and the guidance needed to succeed in the modern world."
    },
    {
      image: '/images/slide14.jpg',
      title: "Sustainable Development Goals",
      description: "Working hand-in-hand with local partners to drive environmental sustainability, healthcare access, and economic empowerment across the region."
    }
  ];

  
  const partners = [
   
    { name: "Ministry of Education", category: "Government Agencies" },
    { name: "State Department for Youth Affairs and Creative Economy", category: "Government Agencies" },
    { name: "National Industrial Training Authority (NITA)", category: "Government Agencies" },
    
    { name: "World Vision Kenya", category: "NGOs" },
    { name: "Plan International Kenya", category: "NGOs" },
    { name: "Save the Children Kenya", category: "NGOs" },
    
    { name: "Ryantech Solutions Ltd", category: "Corporate Partners" },
    { name: "Kenya Community Development Foundation (KCDF)", category: "Community Organizations" },
    { name: "Uwezo Fund", category: "Community Organizations" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="flex flex-col min-h-screen pt-16 font-sans text-gray-800">

      <div className="fixed right-2 md:right-6 top-1/2 transform -translate-y-1/2 z-50 flex flex-col gap-3 items-center">
        <div className="w-[1px] h-12 bg-gray-300"></div>

        <a
          href="https://wa.me/254119529172"
          target="_blank"
          rel="noopener noreferrer"
          className="w-8 h-8 md:w-10 md:h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm hover:border-[#25D366] transition-colors duration-200"
          aria-label="WhatsApp"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 md:w-5 md:h-5 text-[#25D366]">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12.04 2c-5.514 0-9.98 4.467-9.98 9.98 0 1.76.46 3.478 1.335 4.988L2 22l5.146-1.351a9.95 9.95 0 0 0 4.892 1.246h.004c5.513 0 9.98-4.467 9.98-9.98C21.998 6.467 17.554 2 12.04 2zm0 18.164h-.003a8.147 8.147 0 0 1-4.153-1.137l-.298-.177-3.055.801.815-2.978-.194-.306a8.15 8.15 0 0 1-1.248-4.386c0-4.505 3.665-8.171 8.174-8.171 4.502 0 8.166 3.665 8.166 8.171 0 4.506-3.664 8.183-8.204 8.183z"/>
          </svg>
        </a>

        {/* Facebook */}
        <a
          href="https://www.facebook.com/profile.php?id=61591640307755"
          target="_blank"
          rel="noopener noreferrer"
          className="w-8 h-8 md:w-10 md:h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm hover:border-[#1877F2] transition-colors duration-200"
          aria-label="Facebook"
        >
          <Facebook className="w-4 h-4 md:w-5 md:h-5 text-[#1877F2] fill-current" />
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/anubi9690?igsh=NXIwdDBrbTdmMzgz"
          target="_blank"
          rel="noopener noreferrer"
          className="w-8 h-8 md:w-10 md:h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm hover:border-[#E1306C] transition-colors duration-200"
          aria-label="Instagram"
        >
          <Instagram className="w-4 h-4 md:w-5 md:h-5 text-[#E1306C]" />
        </a>

        {/* TikTok */}
        <a
          href="https://vm.tiktok.com/ZS91ysfHjKFJs-0HTH2/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-8 h-8 md:w-10 md:h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm hover:border-black transition-colors duration-200"
          aria-label="TikTok"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 md:w-5 md:h-5 text-black">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
          </svg>
        </a>

        {/* YouTube */}
        <a
          href="https://youtube.com/@anubifoudation?si=aAauAdfetDmTrGyr"
          target="_blank"
          rel="noopener noreferrer"
          className="w-8 h-8 md:w-10 md:h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm hover:border-[#FF0000] transition-colors duration-200"
          aria-label="YouTube"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 md:w-6 md:h-6" xmlns="http://www.w3.org/2000/svg">
             <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" fill="#FF0000" />
          </svg>
        </a>
 
        <div className="w-[1px] h-12 bg-gray-300"></div>
      </div>


      {/* ================= HERO SLIDER ================= */}
      <div className="relative h-[calc(100vh-4rem)] w-full overflow-hidden bg-gray-900">

        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-[75%] md:object-center"
            />
            <div className="absolute inset-0 bg-black/50"></div>
          </div>
        ))}

        {/* --- HERO TEXT CONTENT --- */}
        <div className="absolute inset-0 flex items-center z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pr-12 md:pr-4">
            <div className="max-w-3xl text-left text-white">
              <div key={currentSlide} className="animate-fade-in space-y-5">
                <p className="text-yellow-400 font-semibold tracking-wider uppercase text-sm border-b border-yellow-400/60 pb-1 inline-block">
                  Welcome to Anubi Foundation CBO
                </p>
                <h1 className="font-serif text-4xl md:text-6xl font-bold leading-tight">
                  {slides[currentSlide].title}
                </h1>
                <p className="text-lg md:text-xl text-gray-100 leading-relaxed font-light max-w-2xl">
                  {slides[currentSlide].description}
                </p>
                <div className="flex flex-wrap gap-4 pt-3">
                  <Link to="/programs" className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-7 rounded-md transition-colors">
                    Explore Programs
                  </Link>
                  <Link to="/contact" className="border border-white/70 hover:bg-white hover:text-blue-900 text-white font-semibold py-3 px-7 rounded-md transition-colors">
                    Get Involved
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slide indicators — small, quiet, in keeping with the rest of the page */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'w-6 bg-yellow-400' : 'w-1.5 bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* ================= WHO WE ARE ================= */}
      <div className="bg-white pt-20 pb-24 px-4">
        <div className="max-w-7xl mx-auto">

          {/* Intro Text */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-yellow-600 font-semibold uppercase tracking-wider text-sm mb-3">About Us</h4>
            <div className="w-16 h-[3px] bg-yellow-500 mx-auto mb-8"></div>
            <p className="text-gray-600 text-lg leading-relaxed">
              The Anubi Foundation is a beacon of hope in Kenya. We don't just provide aid; we build capacity.
              Our approach is holistic — addressing the root causes of poverty and inequality through sustainable interventions.
            </p>
          </div>

          {/* Feature List + Image */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
               <div className="absolute -top-3 -left-3 w-full h-full border-2 border-yellow-500 rounded-lg z-0"></div>
               <img
                src="/images/Image.jpeg"
                alt="Community work"
                className="relative z-10 rounded-lg shadow-md w-full h-[420px] object-cover"
              />
            </div>

            <div>
              <h3 className="font-serif text-3xl font-bold text-gray-900 mb-5">Our Holistic Approach</h3>
              <p className="text-gray-600 mb-8">
                We believe in solutions that last. By partnering with local leaders and utilizing indigenous knowledge, we ensure our programs are culturally relevant and impactful.
              </p>
              <ul className="space-y-5 mb-9">
                {[
                  { title: "Community-Led", desc: "Initiatives designed by the people, for the people." },
                  { title: "Sustainable Growth", desc: "Focusing on long-term solutions, not just quick fixes." },
                  { title: "Empowerment", desc: "Uplifting youth and women to be leaders of change." }
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-2.5 flex-shrink-0"></span>
                    <div>
                      <strong className="block text-gray-900 text-lg mb-1">{item.title}</strong>
                      <span className="text-gray-600 text-sm">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <Link to="/about" className="inline-flex items-center text-blue-900 font-semibold border-b-2 border-blue-900/30 hover:border-yellow-500 hover:text-yellow-600 transition-colors pb-0.5">
                Read our full story
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ================= CORE PILLARS ================= */}
      <div className="py-24 px-4 bg-slate-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Pillars</h2>
            <p className="text-gray-600 text-lg">
              We focus our efforts where they matter most.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: "Sports & Talent", desc: "Uniting youth and identifying raw talent through structured leagues." },
              { title: "Education", desc: "Scholarships and mentorship to ensure no child is left behind." },
              { title: "Civic Advocacy", desc: "Educating communities on rights for a just and equitable society." },
              { title: "Community Development ", desc: "Sustainable farming and healthcare initiatives for better living." }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-7 rounded-lg border border-gray-200 hover:border-yellow-500 transition-colors">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= MONITORING & EVALUATION SECTION ================= */}
      <div className="bg-green-900 text-white py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-start gap-12">
            <div className="md:w-1/3">
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Monitoring &<br/>Evaluation</h2>
              <p className="text-green-100 leading-relaxed text-lg mb-6">
                Anubi Foundation is committed to transparency, accountability, and continuous learning to ensure effective delivery of its programs.
              </p>
              <div className="w-16 h-[3px] bg-lime-400"></div>
            </div>

            {/* Right Col: Details */}
            <div className="md:w-2/3 grid md:grid-cols-2 gap-6">
              {/* M&E Approach */}
              <div className="bg-white/5 p-7 rounded-lg border border-white/10">
                <h3 className="text-lg font-bold text-lime-400 mb-4">Our Approach</h3>
                <ul className="space-y-3.5">
                  {[
                    "Clear program indicators aligned to objectives",
                    "Routine data collection (reports & feedback)",
                    "Periodic reviews with stakeholders",
                    "Outcome and impact assessments",
                    "Documentation of lessons learned"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start text-sm text-gray-200">
                      <span className="w-1.5 h-1.5 bg-lime-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* M&E Purpose */}
              <div className="bg-white/5 p-7 rounded-lg border border-white/10">
                <h3 className="text-lg font-bold text-lime-400 mb-4">Purpose</h3>
                <ul className="space-y-3.5">
                  {[
                    "Track progress and results",
                    "Ensure efficient use of resources",
                    "Improve program quality and impact",
                    "Strengthen accountability to donors & community"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start text-sm text-gray-200">
                      <span className="w-1.5 h-1.5 bg-lime-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= GOVERNANCE SECTION ================= */}
      <div className="py-24 px-4 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
             <h2 className="font-serif text-3xl font-bold text-gray-900 mb-4">Governance Structure</h2>
             <div className="w-16 h-[3px] bg-lime-500 mx-auto mb-4"></div>
             <p className="text-gray-600 max-w-2xl mx-auto">Ensuring strategic oversight and operational excellence.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Board */}
            <div className="pl-6 border-l-2 border-lime-500">
              <h3 className="text-2xl font-bold text-gray-800 mb-3">BOARD OF COMMITTEES </h3>
              <p className="text-gray-600 leading-relaxed">
                Anubi Foundation is overseen by a duly constituted Board of Directors that provides strategic direction, policy oversight, and fiduciary responsibility in line with its constitution and applicable laws.
              </p>
            </div>

            {/* Secretariat */}
            <div className="pl-6 border-l-2 border-blue-800">
              <h3 className="text-2xl font-bold text-gray-800 mb-3">The Secretariat</h3>
              <p className="text-gray-600 leading-relaxed">
                Day-to-day operations are managed by a Secretariat Led by C.E.O, accountable to the Board for program implementation, financial management, and stakeholder engagement.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= OUR PARTNERS SECTION ================= */}
      <div className="py-12 px-4 bg-slate-50 border-t border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Our <span className="text-yellow-500">Partners</span>
            </h2>
            <div className="w-14 h-[3px] bg-yellow-500 mx-auto"></div>
          </div>

          <PartnersCarousel partners={partners} />
        </div>
      </div>

      {/* ================= CALL TO ACTION ================= */}
      <div className="py-16 px-4 bg-gray-900 text-white border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="font-serif text-2xl font-bold mb-8">Ready to make a difference?</h3>
          <div className="flex flex-col sm:flex-row justify-center gap-5">
            <Link to="/contact" className="bg-blue-900 hover:bg-blue-800 text-white font-semibold py-3 px-8 rounded-md transition-colors">
              Become a Partner
            </Link>
            <Link to="/donate" className="border border-gray-500 hover:bg-white hover:text-gray-900 hover:border-white text-white font-semibold py-3 px-8 rounded-md transition-colors">
              Donate Now
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Home;