import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import FAQAccordion from '../components/FAQAccordion';

const About = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#faqs') {
      const el = document.getElementById('faqs');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <div className="font-sans text-gray-800 pt-16">
 
      <div className="pt-12 pb-20 px-4 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Left: Our Story */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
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
                Empowered and resilient communities with equal opportunities for sustainable development.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 font-montserrat mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">These principles guide every decision we make and every action we take.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Empowerment", desc: "Giving individuals control over their futures through skills and knowledge." },
              { title: "Resilience", desc: "Building communities that can adapt, survive, and thrive amidst challenges." },
              { title: "Social Justice", desc: "Advocating for fairness, equity, and equal access to resources." },
              { title: "Sustainability", desc: "Fostering environments that preserve resources for future generations." },
              { title: "Well-being", desc: "Ensuring access to essential needs for a dignified life." },
              { title: "Inclusivity", desc: "Ensuring no one is left behind, regardless of background or status." },
            ].map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
  
      <FAQAccordion />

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