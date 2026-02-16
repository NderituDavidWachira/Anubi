import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Trophy, BookOpen, Megaphone, Hammer, 
  CheckCircle2, ArrowRight, Heart, Users, 
  Baby, GraduationCap, Sprout, BarChart3, 
  ClipboardCheck, Landmark, Gavel, Camera,
  PlayCircle
} from 'lucide-react';

// --- SUB-COMPONENT: Program Media Gallery ---
const MediaStrip = ({ colorClass }) => (
  <div className="mt-8 border-t border-gray-100 pt-6">
    <div className="flex items-center justify-between mb-4">
      <h5 className="text-sm font-bold text-gray-700 flex items-center gap-2">
        <Camera className="w-4 h-4 text-lime-600" />
        Media Highlights
      </h5>
      {/* View All Gallery button removed */}
    </div>
    {/* Placeholder for uploaded images/videos */}
    <div className="grid grid-cols-4 gap-2 h-20">
      <div className="rounded-lg bg-gray-200 overflow-hidden relative group cursor-pointer">
        <img src="/images/slide12.jpg" className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform" alt="Activity" />
      </div>
      <div className="rounded-lg bg-gray-200 overflow-hidden relative group cursor-pointer">
        <img src="/images/slide13.jpg" className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform" alt="Activity" />
      </div>
      <div className="rounded-lg bg-gray-200 overflow-hidden relative group cursor-pointer">
        <img src="/images/slide11.jpg" className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform" alt="Activity" />
        {/* Video Indicator Overlay Example */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10">
          <PlayCircle className="w-6 h-6 text-white drop-shadow-md" />
        </div>
      </div>
      <div className="rounded-lg bg-gray-100 flex items-center justify-center text-xs text-gray-400 font-medium border border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors">
        +12
      </div>
    </div>
  </div>
);

const ProgramCard = ({ title, icon, description, activities, outcomes, colorClass, bgImage }) => (
  <div className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-100 hover:border-lime-500/30">
    
    {/* Card Header with Image & Reduced Overlay */}
    <div className="relative h-64 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url('${bgImage}')` }}
      />
      <div className={`absolute inset-0 ${colorClass} opacity-60 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-70`}></div>
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent"></div>

      <div className="relative z-10 h-full flex flex-col justify-end p-6">
        <div className="bg-white/20 w-fit p-3 rounded-2xl backdrop-blur-md mb-4 shadow-sm border border-white/20">
          {React.cloneElement(icon, { className: "w-8 h-8 text-white" })}
        </div>
        <h3 className="text-3xl font-bold font-montserrat text-white tracking-tight drop-shadow-md">{title}</h3>
        <div className="w-12 h-1 bg-lime-400 mt-3 rounded-full shadow-sm"></div>
      </div>
    </div>

    {/* Card Body */}
    <div className="p-8 flex-1 flex flex-col">
      <p className="text-gray-600 mb-8 leading-relaxed text-lg font-medium">{description}</p>
      
      {/* Activities Section */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-full bg-lime-100 text-lime-800 text-xs font-bold uppercase tracking-wider">
                What We Do
            </span>
            <div className="h-px bg-gray-200 flex-1"></div>
        </div>
        <ul className="space-y-3">
          {activities.map((act, i) => (
            <li key={i} className="flex items-start text-sm text-gray-700">
              <CheckCircle2 className="w-5 h-5 text-lime-600 mr-3 mt-0.5 flex-shrink-0" />
              <span className="font-medium text-gray-600">{act}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Outcomes Section */}
      <div className="mt-auto">
        <h4 className="flex items-center font-bold text-gray-800 text-sm uppercase tracking-wider mb-4">
          <span className="w-2 h-2 rounded-full bg-green-700 mr-2"></span>
          Expected Impact
        </h4>
        <ul className="space-y-2">
          {outcomes.map((out, i) => (
            <li key={i} className="flex items-start text-sm text-gray-600 italic">
              <ArrowRight className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
              <span>{out}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* NEW: Media/Photos Section per Programme */}
      <MediaStrip colorClass={colorClass} />
    </div>
  </div>
);

const Programs = () => {
  const programs = [
    {
      title: "Sports Development",
      icon: <Trophy />,
      colorClass: "bg-blue-900", 
      bgImage: "/images/slide12.jpg", 
      description: "Using sports as a strategic tool for youth engagement, peacebuilding, and talent identification in Kenya.",
      activities: [
        "Community sports tournaments",
        "Youth sports clubs establishment",
        "Sports equipment drives",
        "Mentorship sessions"
      ],
      outcomes: [
        "Improved discipline & teamwork",
        "Reduction in idle-time social vices",
        "Identification of elite talent"
      ]
    },
    {
      title: "Education Support",
      icon: <BookOpen />,
      colorClass: "bg-yellow-600",
      bgImage: "/images/slide13.jpg",
      description: "Reducing barriers to education for vulnerable children to ensure retention and quality learning.",
      activities: [
        "Scholarships & school fees",
        "Book & material donations",
        "Digital literacy workshops",
        "Infrastructure improvement"
      ],
      outcomes: [
        "Improved academic performance",
        "Higher school retention rates",
        "Digitally literate youth"
      ]
    },
    {
      title: "Advocacy",
      icon: <Megaphone />,
      colorClass: "bg-cyan-700",
      bgImage: "/images/slide11.jpg",
      description: "Championing the rights and welfare of marginalized groups through vocal and visible community action.",
      activities: [
        "GBV prevention campaigns",
        "Human rights training",
        "Environmental drives",
        "Stakeholder dialogues"
      ],
      outcomes: [
        "Informed decision making",
        "Reduction in rights violations",
        "Cleaner, greener environments"
      ]
    },
    {
      title: "Livelihoods",
      icon: <Hammer />,
      colorClass: "bg-emerald-700",
      bgImage: "/images/slide14.jpg",
      description: "Uplifting living standards through sustainable economic and health initiatives.",
      activities: [
        "Agribusiness training",
        "Clean water projects",
        "Public health outreach",
        "Small business starter kits"
      ],
      outcomes: [
        "Enhanced household income",
        "Improved community health",
        "Self-reliant families"
      ]
    }
  ]; 

  return (
    <div className="font-sans text-gray-800 pt-16">
      
      {/* ================= HERO SECTION ================= */}
      <div className="relative py-24 px-4 md:py-36 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 flex">
           <div className="w-1/2 h-full bg-cover bg-center" style={{ backgroundImage: "url('/images/slide12.jpg')" }}></div>
           <div className="w-1/2 h-full bg-cover bg-center" style={{ backgroundImage: "url('/images/slide13.jpg')" }}></div>
        </div>
        <div className="absolute inset-0 bg-green-950/85 mix-blend-multiply"></div>
        <div className="absolute bottom-0 left-0 w-full h-32 md:h-64 bg-gradient-to-t from-gray-50 via-gray-50/50 to-transparent z-20"></div>
        
        <div className="relative z-30 text-center max-w-4xl mx-auto">
           <div className="inline-block bg-lime-500/20 text-lime-300 border border-lime-400/30 rounded-full px-4 py-1 mb-6 text-sm font-bold tracking-widest uppercase backdrop-blur-sm">
             Our Impact
           </div>
           <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 font-montserrat tracking-tight drop-shadow-lg">
             Programs that <span className="text-lime-400 underline decoration-4 decoration-lime-400/30 underline-offset-4">Change Lives</span>
           </h1>
           <p className="text-xl text-gray-100 max-w-2xl mx-auto leading-relaxed font-light drop-shadow-md">
             We implement integrated approaches that empower youth, strengthen families, and build cohesive communities across Kenya.
           </p>
        </div>
      </div>

      {/* ================= PROGRAMS GRID ================= */}
      <div className="py-12 px-4 max-w-7xl mx-auto -mt-32 relative z-30">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {programs.map((prog, index) => (
            <ProgramCard key={index} {...prog} />
          ))}
        </div>
      </div>

      
      {/* ================= BENEFICIARIES SECTION ================= */}
      <div className="bg-gray-50 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
             <h2 className="text-2xl md:text-3xl font-bold text-gray-900 font-montserrat mb-4">Who We Serve</h2>
             <p className="text-gray-600 max-w-2xl mx-auto">Our interventions are strictly targeted to reach those who need support the most.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { label: "Children", icon: <Baby /> },
              { label: "Youth", icon: <Users /> },
              { label: "Students", icon: <GraduationCap /> },
              { label: "Women", icon: <Heart /> },
              { label: "Farmers", icon: <Sprout /> },
              { label: "Community", icon: <Users /> },
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center hover:border-lime-500 hover:shadow-lg hover:-translate-y-1 transition duration-300 group cursor-default">
                <div className="bg-lime-50 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 text-green-700 group-hover:bg-lime-600 group-hover:text-white transition-colors duration-300">
                  {React.cloneElement(item.icon, { className: "w-7 h-7" })}
                </div>
                <h3 className="font-bold text-gray-800 text-sm group-hover:text-lime-700 transition-colors">{item.label}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= CTA SECTION ================= */}
      <div className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto bg-green-900 rounded-[2.5rem] p-8 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
          <div 
            className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-10 mix-blend-overlay"
            style={{ backgroundImage: "url('/images/slide12.jpg')" }}
          ></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold font-montserrat mb-6">Partner With Us Today</h2>
            <p className="text-green-100 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              Whether through donations, volunteering, or partnerships, your support helps us expand these programs to more villages in Kenya.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <Link to="/donate" className="bg-lime-500 text-green-900 px-8 py-4 rounded-full font-bold hover:bg-lime-400 transition shadow-lg shadow-lime-900/50 transform hover:-translate-y-1">
                Donate Now
              </Link>
              <Link to="/contact" className="bg-transparent border-2 border-lime-500 text-lime-400 px-8 py-4 rounded-full font-bold hover:bg-lime-500 hover:text-green-900 transition transform hover:-translate-y-1">
                Become a Volunteer
              </Link>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}; 
export default Programs;