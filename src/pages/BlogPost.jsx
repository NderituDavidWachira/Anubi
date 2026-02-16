import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Clock, Tag, ChevronRight } from 'lucide-react';

const BlogPost = () => {
  const { id } = useParams();

  // Scroll to top when opening a new post
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // --- ALL BLOG DATA (IDs 1-6) ---
  const blogPosts = [
    {
      id: 1,
      title: "Annual Sports Gala Success: Uniting Homa Bay Through Talent",
      category: "Sports",
      date: "October 12, 2025",
      author: "John Doe",
      image: "/images/slide12.jpg", 
      readTime: "5 min read",
      content: `
        The atmosphere at the Homa Bay Stadium was electric this past weekend as over 500 youths gathered for the Annual Anubi Foundation Sports Gala. What started as a small initiative three years ago has now blossomed into one of the region's most anticipated events.
        
        "We are not just playing for trophies," said James Ouma, one of the team captains. "We are playing for our future. This foundation gives us a place to belong."

        ### The Gala Featured:
        
        * **16 Football Teams** competing for the regional cup.
        * **Talent Scouts** from national clubs looking for the next stars.
        * **Mentorship Sessions** covering discipline, drug abuse prevention, and career guidance.

        ### Community Impact

        Local businesses reported a surge in activity during the weekend, and community leaders praised the initiative for keeping youth engaged in productive activities during the school holidays.

        > "Sports has the power to change the world. It has the power to inspire. It has the power to unite people in a way that little else does."

        As we wrap up this year's edition, we are already looking forward to 2026. With your continued support, we hope to introduce basketball and athletics into the program.
      `
    },
    {
      id: 2,
      title: "Tree Planting Day: Restoring Our Green Cover",
      category: "Environment",
      date: "September 28, 2025",
      author: "Sarah Smith",
      image: "/images/slide14.jpg",
      readTime: "4 min read",
      content: `
        Climate change is no longer a distant threat; it is a reality we face daily in Homa Bay. This week, the Anubi Foundation partnered with the County Government to plant over 1,000 indigenous tree seedlings in vital catchment areas.
        
        The initiative focused on restoring green cover in areas affected by recent deforestation. We engaged 200 volunteers, mostly students from local high schools, teaching them the importance of environmental stewardship.
        
        ### Why It Matters
        
        Trees are the lungs of our planet. By restoring the forest cover, we are:
        * Reducing soil erosion near the lake.
        * Creating micro-climates that support agriculture.
        * Beautifying our community.

        "We are planting trees not just for today, but for the future generations who will inherit this land," said our Environmental Lead.
      `
    },
    {
      id: 3,
      title: "Back to School Drive: Supporting Education",
      category: "Education",
      date: "September 15, 2025",
      author: "Jane Kemunto",
      image: "/images/slide11.jpg",
      readTime: "3 min read",
      content: `
        Education is the great equalizer. However, for many families in our region, the cost of basic supplies can be a barrier to attendance.
        
        Our Back to School Drive successfully distributed books, uniforms, and sanitary towels to 200 vulnerable students ahead of the new term. This ensures that these students can step into the classroom with confidence and dignity.
        
        ### The Kit Included:
        * 2 Pairs of School Uniforms
        * Exercise Books and Stationery
        * A Solar Lamp for night studies
        
        We thank our donors and partners who made this possible. Your contribution is directly keeping a child in school.
      `
    },
    {
      id: 4,
      title: "Community Health Outreach",
      category: "Health",
      date: "August 10, 2025",
      author: "Dr. Peter Omondi",
      image: "/images/slide13.jpg", 
      readTime: "6 min read",
      content: `
        Access to quality healthcare remains a challenge in rural outposts. Our recent medical camp served over 300 residents, providing free checkups, medication, and nutritional advice for young mothers.
        
        The outreach focused on preventative care, including blood pressure screenings, diabetes checks, and deworming for children. We also held workshops on hygiene and sanitation to prevent common waterborne diseases.
        
        We are grateful to the volunteer doctors and nurses who dedicated their weekend to serving the community.
      `
    },
    {
      id: 5,
      title: "New Kits for Local Teams",
      category: "Sports",
      date: "July 22, 2025",
      author: "John Doe",
      image: "/images/slide12.jpg", 
      readTime: "3 min read",
      content: `
        Professionalism in sports starts with the right gear. Thanks to our partners, 12 local football clubs received brand new kits and training equipment this week.
        
        The donation included jerseys, boots, balls, and cones. This equipment will allow the teams to train more effectively and present themselves professionally during league matches. 
        
        "Looking like a pro makes you play like a pro," said one of the team captains. "We are playing for our future."
      `
    },
    {
      id: 6,
      title: "World Environment Day",
      category: "Environment",
      date: "June 05, 2025",
      author: "Sarah Smith",
      image: "/images/slide14.jpg",
      readTime: "4 min read",
      content: `
        Celebrating our planet by cleaning up the lake shores and educating the community on proper waste disposal and recycling management.
        
        The team spent the day collecting plastic waste from the shores of Lake Victoria. We collected over 500kg of waste which was sent to a recycling plant in Kisumu. 
        
        Pollution in the lake affects fish stocks and water quality, directly impacting the livelihoods of our fishermen. Today was a small step towards a cleaner lake.
      `
    }
  ];

  // Helper to find current post
  const post = blogPosts.find((p) => p.id === parseInt(id));

  // If post not found
  if (!post) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 pt-24 bg-gray-50">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Article Not Found</h2>
        <Link to="/news" className="bg-green-700 text-white px-6 py-3 rounded-full font-bold hover:bg-green-800 transition">
          Back to News
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pt-16 pb-16 font-sans">
      
      {/* ================= HERO SECTION ================= */}
      <div className="w-full h-[500px] relative overflow-hidden flex items-end">
        
        {/* 1. Background Image */}
        <div className="absolute inset-0">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        </div>

        {/* 2. Dark Green Overlay with Multiply Blend */}
        <div className="absolute inset-0 bg-green-950/90 mix-blend-multiply z-10"></div>
        
        {/* 3. Gradient Fade to Gray-50 (Blending Mode Effect) */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-50 to-transparent z-20"></div>
        
        {/* Content */}
        <div className="relative z-30 w-full pb-16 px-4">
          <div className="max-w-7xl mx-auto w-full px-4">
            
            <Link to="/news" className="inline-flex items-center text-lime-300 hover:text-white transition-colors mb-6 text-sm font-semibold">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to News
            </Link>

            <div className="flex items-center space-x-4 mb-4">
              <span className="bg-lime-500/20 text-lime-300 border border-lime-500/30 text-xs font-bold px-3 py-1 rounded uppercase tracking-wide backdrop-blur-sm">
                {post.category}
              </span>
              <span className="text-gray-300 text-sm flex items-center">
                <Clock className="w-4 h-4 mr-1 text-lime-400" /> {post.readTime}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-6 max-w-4xl drop-shadow-lg">
              {post.title}
            </h1>

            <div className="flex items-center space-x-6 text-white/90">
               <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-700 rounded-full flex items-center justify-center font-bold mr-3 border-2 border-lime-400/50 text-white">
                    {post.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{post.author}</p>
                    <div className="flex items-center text-xs text-lime-200/80">
                        <Calendar className="w-3 h-3 mr-1" />
                        {post.date}
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MAIN CONTENT LAYOUT (Grid) ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* LEFT COLUMN: Article Text */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
            {/* Updated Prose to prose-green */}
            <div className="prose prose-lg prose-green max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
              {post.content}
            </div>

            {/* Tags */}
            <div className="mt-12 pt-8 border-t border-gray-100 flex items-center space-x-2">
                <Tag className="w-4 h-4 text-lime-600" />
                <span className="font-bold text-gray-900 text-sm">Tags:</span>
                <span className="bg-lime-50 text-green-800 px-3 py-1 rounded-full text-xs font-medium border border-lime-100">Homa Bay</span>
                <span className="bg-lime-50 text-green-800 px-3 py-1 rounded-full text-xs font-medium border border-lime-100">Community</span>
                <span className="bg-lime-50 text-green-800 px-3 py-1 rounded-full text-xs font-medium border border-lime-100">{post.category}</span>
            </div>
          </div>

          {/* RIGHT COLUMN: Sidebar (Recent News & Donate) */}
          <div className="lg:col-span-1 space-y-8">
            
            {/* Recent News Widget */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6 border-b border-gray-100 pb-2 font-montserrat">Recent News</h3>
              <div className="space-y-6">
                {blogPosts
                  .filter(p => p.id !== post.id) // Exclude current post
                  .slice(0, 4) // Show 4 items
                  .map((recent) => (
                    <Link to={`/news/${recent.id}`} key={recent.id} className="flex group">
                      <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
                        <img src={recent.image} alt={recent.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-300" />
                      </div>
                      <div className="ml-4">
                        <h4 className="text-sm font-bold text-gray-800 leading-snug group-hover:text-green-700 transition mb-1">
                          {recent.title}
                        </h4>
                        <div className="flex items-center text-xs text-gray-500">
                           <Calendar className="w-3 h-3 mr-1 text-lime-600" />
                           {recent.date}
                        </div>
                      </div>
                    </Link>
                ))}
              </div>
            </div>

            {/* Donate / CTA Widget */}
            <div className="bg-green-900 rounded-2xl shadow-lg p-8 text-center text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-lime-500 rounded-full opacity-20 blur-xl group-hover:opacity-30 transition duration-500"></div>
                <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-20 h-20 bg-white rounded-full opacity-10 blur-xl"></div>
                
                <h3 className="text-xl font-bold mb-3 relative z-10 font-montserrat">Want to help us do more?</h3>
                <p className="text-green-100 text-sm mb-6 relative z-10 leading-relaxed">
                    Your contribution can help us reach more youths in Homa Bay and expand our programs.
                </p>
                <Link to="/contact" className="inline-block bg-lime-400 text-green-900 font-bold py-3 px-8 rounded-full hover:bg-white transition relative z-10 shadow-lg">
                    Donate Now
                </Link>
            </div>

          </div>

        </div>
      </div>
      
    </div>
  );
};

export default BlogPost;