import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="font-sans text-gray-800 pt-16">
 
      <div className="relative py-24 px-4 overflow-hidden md:py-32 flex items-center justify-center">
        
    
        <div className="absolute inset-0 flex">
            <div 
                className="w-1/2 h-full bg-cover bg-center" 
                style={{ backgroundImage: "url('/images/abt.jpeg')" }}
            ></div>
            <div 
                className="w-1/2 h-full bg-cover bg-center object-top" 
                style={{ backgroundImage: "url('/images/about.jpeg')" }}
            ></div>
        </div>

        {/* 2. Dark Overlay for Text Readability (Green-950 Tint) */}
        <div className="absolute inset-0 bg-green-950/85 mix-blend-multiply"></div>
        
        {/* 3. NEW: GRADIENT FADE TO WHITE (The "Blending Mode" Effect) */}
        <div className="absolute bottom-0 left-0 w-full h-32 md:h-48 bg-gradient-to-t from-white via-white/60 to-transparent z-20"></div>

        {/* Content Layer */}
        <div className="relative z-30 max-w-7xl mx-auto text-center">
          <h4 className="text-lime-400 font-bold uppercase tracking-widest text-sm mb-4">Who We Are</h4>
          
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 font-montserrat drop-shadow-lg">
            Restoring Hope, <br /> Building Futures.
          </h1>
          <p className="text-gray-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light drop-shadow-md mb-8">
            We are more than an organization; we are a movement dedicated to uplifting the vulnerable and empowering the next generation.
          </p>
          
          {/* Buttons reflecting the screenshot style */}
          <div className="flex justify-center gap-4">
            <Link to="/programs" className="bg-lime-600 text-white font-bold py-3 px-8 rounded-full hover:bg-lime-700 transition shadow-lg flex items-center">
               Explore Programs
            </Link>
            <Link to="/contact" className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-green-900 transition">
               Get Involved
            </Link>
          </div>
        </div>
      </div>

   
      <div className="pt-12 pb-20 px-4 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Left: Our Story */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <span className="w-12 h-1 bg-lime-600 rounded-full"></span>
              <span className="text-gray-800 font-bold uppercase tracking-wider text-sm">Our Background</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6 font-montserrat">From Humble Beginnings at Dunga School</h2>
            <div className="prose text-gray-600 leading-relaxed space-y-4">
              <p>
                Founded in February 2025, Anubi Foundation Community-Based Organization (Anubi Foundation CBO) was established by CPA. Erick Otieno, FA with a vision to empower communities and create lasting opportunities for vulnerable and underserved populations. 
              </p>
              <p>
                Inspired by the untapped potential of young people and the challenges faced by many communities, the Foundation was created to bridge gaps in education, sports development, advocacy and community development. What began as a personal commitment to make a difference has grown into a community-driven organization dedicated to transforming lives through sustainable programmes and strategic partnerships.
              </p>
              <p>
                Today, Anubi Foundation works with communities, government institutions, development partners and volunteers to promote access to quality education, nurture talent through sports, champion social justice and implement community development initiatives that improve lives and build a brighter future. 
              </p>
              <p style={{
                fontWeight:"bold",
                textAlign:"center"
              }}>
                Building Tomorrow Together. 
              </p>
            </div>
          </div>

          {/* Right: Mission & Vision Cards */}
          <div className="space-y-6">
            <div className="bg-green-50 p-8 rounded-2xl border-l-4 border-green-700 hover:shadow-lg transition duration-300">
              <div className="flex items-center mb-4">
                <h3 className="text-xl font-bold text-gray-900">Our Mission</h3>
              </div>
              <p className="text-gray-700">
                To empower and uplift the community through education, Sports development, advocacy and community development by fostering innovation, strategic partnerships and inclusive participation. 
              </p>
            </div>

            <div className="bg-lime-50 p-8 rounded-2xl border-l-4 border-lime-600 hover:shadow-lg transition duration-300">
              <div className="flex items-center mb-4">
                <h3 className="text-xl font-bold text-gray-900">Our Vision</h3>
              </div>
              <p className="text-gray-700">
                To be a leading community based organization dedicated to promoting social, economic and environmental well-being in Kenya.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= CORE VALUES ================= */}
      <div className="bg-gray-50 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 font-montserrat mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">These principles guide every decision we make and every action we take.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Empowerment", desc: "Giving individuals control over their futures through skills and knowledge." },
              { title: "Resilience", desc: "Building communities that can adapt, survive, and thrive amidst challenges." },
              { title: "Social Justice", desc: "Advocating for fairness, equity, and equal access to resources." },
              { title: "Sustainability", desc: "Fostering environments that preserve resources for future generations." },
              { title: "Well-being", desc: "Ensuring access to essential needs for a dignified life." },
              { title: "Inclusivity", desc: "Ensuring no one is left behind, regardless of background or status." },
            ].map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= STRATEGIC OBJECTIVES ================= */}
      <div className="py-20 px-4 max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
          
          <div 
            className="absolute inset-0 bg-cover bg-center" 
            style={{ backgroundImage: "url('/images/slide11.jpg')" }}
          ></div>
          
          <div className="absolute inset-0 bg-green-950/90 backdrop-blur-sm mix-blend-multiply"></div>

          <div className="relative z-10 grid md:grid-cols-2">
            <div className="p-10 md:p-16 text-white">
              <h4 className="text-lime-400 font-bold uppercase tracking-wider text-sm mb-4">Why We Exist</h4>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 font-montserrat">Our Strategic Objectives</h2>
              <p className="text-green-50 mb-8 leading-relaxed">
                To achieve our vision, we have outlined specific strategic goals that focus our efforts and resources where they are needed most.
              </p>
              <Link to="/programs" className="inline-flex items-center bg-lime-600 text-white font-bold py-3 px-8 rounded-full hover:bg-lime-700 transition shadow-lg">
                View Our Programs
              </Link>
            </div>

            <div className="bg-black/20 p-10 md:p-16 backdrop-blur-md border-l border-white/10">
              <ul className="space-y-6">
                {[
                  "Identify and nurture sports talent among youth.",
                  "Support access to quality education for vulnerable learners.",
                  "Empower communities through advocacy on health & rights.",
                  "Strengthen community structures for sustainable development.",
                  "Offer mentorship programs for positive youth development."
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start text-white">
                    <span className="text-lg leading-relaxed drop-shadow-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* ================= CTA SECTION ================= */}
      <div className="bg-white py-16 px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Want to be part of our story?</h2>
        <div className="flex justify-center gap-4">
          <Link to="/contact" className="bg-white border-2 border-green-700 text-green-700 font-bold py-3 px-8 rounded-full hover:bg-green-700 hover:text-white transition">
            Contact Us
          </Link>
          <Link to="/donate" className="bg-lime-600 border-2 border-lime-600 text-white font-bold py-3 px-8 rounded-full hover:bg-lime-700 transition shadow-lg">
            Make a Donation
          </Link>
        </div>
      </div>

    </div>
  );
};

export default About;