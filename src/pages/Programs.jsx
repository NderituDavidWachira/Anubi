import React from 'react';
import { Link } from 'react-router-dom';

const ProgramCard = ({ title, description, activities, outcomes, colorClass, bgImage }) => (
  <div className="bg-white rounded-3xl shadow-lg overflow-hidden flex flex-col h-full border border-gray-100">
    
    {/* Card Header with Image */}
    <div className="relative h-64 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${bgImage}')` }}
      />
      <div className={`absolute inset-0 ${colorClass} opacity-60 mix-blend-multiply`}></div>
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent"></div>

      <div className="relative z-10 h-full flex flex-col justify-end p-6">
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
            <li key={i} className="text-sm text-gray-700">
              <span className="font-medium text-gray-600">{act}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Outcomes Section */}
      <div className="mt-auto">
        <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider mb-4">
          Expected Impact
        </h4>
        <ul className="space-y-2">
          {outcomes.map((out, i) => (
            <li key={i} className="text-sm text-gray-600 italic">
              <span>{out}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

const Programs = () => {
  const programs = [
    {
      title: "Education and Capacity Development ",
      colorClass: "bg-blue-900", 
      bgImage: "/images/slide12.jpg", 
      activities: [
        "Provide bursaries and scholarships. ",
        "Offer mentorship and life skills.",
        "Support digital literacy.",
        "Supply learning materials."
      ],
      outcomes: [
        "Increased access to education.",
        "Improved academic performance.",
        "Skilled and empowered learners.",
        "Better future opportunities."
      ]
    },
    {
      title: "Sports Development and Talent Management",
      colorClass: "bg-yellow-600",
      bgImage: "/images/slide13.jpg",
      activities: [
        "Identify and nurture talent.",
        "Organize sports activities.",
        "Mentor young athletes.",
        "Promote healthy living."
      ],
      outcomes: [
        "Improved sports talent.",
        "Increased youth participation.",
        "Enhanced discipline and teamwork.",
        "Healthier communities."
      ]
    },
    {
      title: "Advocacy and Social Justice",
      colorClass: "bg-cyan-700",
      bgImage: "/images/slide11.jpg",
      activities: [
        "Promote human rights.",
        "Conduct civic education.",
        "Advocate for equality and inclusion. ",
        "Protect vulnerable groups."
      ],
      outcomes: [
        "Informed communities. ",
        "Increased social inclusion. ",
        "Stronger community participation.",
        "Improved social justice."
      ]
    },
    {
      title: "Community Development and Environment",
      colorClass: "bg-emerald-700",
      bgImage: "/images/slide14.jpg",
      activities: [
        "Empower communities.",
        "Promote environmental conservation.",
        "Support health and sanitation.",
        "Improve livelihoods."
      ],
      outcomes: [
        "Improved quality of life.",
        "Sustainable communities.",
        "Cleaner environment.",
        "Increased community resilience."
      ]
    }
  ]; 

  return (
    <div className="font-sans text-gray-800 pt-16">
      
     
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

      
      
      <div className="bg-gray-50 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
             <h2 className="text-2xl md:text-3xl font-bold text-gray-900 font-montserrat mb-4">Who We Serve</h2>
             <p className="text-gray-600 max-w-2xl mx-auto">Our interventions are strictly targeted to reach those who need support the most.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { label: "Children" },
              { label: "Youth" },
              { label: "Students" },
              { label: "Women" },
              { label: "Farmers" },
              { label: "Community" },
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
                <h3 className="font-bold text-gray-800 text-sm">{item.label}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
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