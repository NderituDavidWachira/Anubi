import React from 'react';
import { 
  Heart, CreditCard, Smartphone, CheckCircle2, 
  ShieldCheck, Globe, BookOpen, Utensils, 
  Trophy 
} from 'lucide-react';

const Donate = () => {
  const impactTiers = [
    {
      title: "School Supplies",
      icon: <BookOpen className="w-6 h-6" />,
      desc: "Provides exercise books, pens, and pencils for one student for a whole term."
    },
    {
      title: "Sanitary Kit",
      icon: <Heart className="w-6 h-6" />,
      desc: "Keeps a girl in school with a year's supply of sanitary towels and hygiene products."
    },
    {
      title: "Sports Gear",
      icon: <Trophy className="w-6 h-6" />,
      desc: "Purchases a football and uniform set for a local village team to boost talent."
    },
    {
      
      title: "School Fees",
      icon: <Utensils className="w-6 h-6" />,
      desc: "Pays partial tuition or exam fees for a vulnerable orphan student."
    }
  ];

  return (
    <div className="font-sans text-gray-800 pt-16">

     
      <div className="relative py-24 md:py-32 flex items-center justify-center overflow-hidden">
        
        <div 
            className="absolute inset-0 bg-cover bg-center" 
            style={{ backgroundImage: "url('/images/slide13.jpg')" }} 
        ></div>

        {/* 2. Dark Green Overlay with Multiply Blend */}
        <div className="absolute inset-0 bg-green-950/85 mix-blend-multiply"></div>
        
        {/* 3. Gradient Fade to White (Blending Mode Effect) */}
        <div className="absolute bottom-0 left-0 w-full h-32 md:h-48 bg-gradient-to-t from-white via-white/60 to-transparent z-20"></div>
        
        {/* Content Layer */}
        <div className="relative z-30 text-center max-w-4xl mx-auto text-white px-4">
           
           <h1 className="text-3xl md:text-5xl font-extrabold mb-4 font-montserrat tracking-tight leading-tight">
             Invest in the Future of <br/> <span className="text-lime-400">Kenya Youth</span>
           </h1>
           <p className="text-base md:text-lg text-gray-100 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">
             100% of your donation goes directly towards our programs. From school fees to sports equipment, your contribution creates tangible, lasting change.
           </p>
        </div>
      </div>

      <div className="py-16 px-4 bg-gray-50 relative z-30">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 font-montserrat mb-4">Support</h2>
            <p className="text-gray-600">Choose a secure and convenient way to send your support.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {/* ---- Bank Transfer ---- */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 group hover:border-green-900 transition-all duration-300">
              <div className="bg-green-900 p-6 text-white flex items-center justify-center">
                <div>
                  <h3 className="text-2xl font-bold font-montserrat">Bank Transfer</h3>
                  <p className="text-green-200 text-sm opacity-90">Local & International Transfers</p>
                </div>
               
              </div>
              
              <div className="p-8">
                <div className="space-y-4">
                  <div className="flex flex-col pb-3 border-b border-gray-100">
                    <span className="text-sm text-gray-500 uppercase tracking-wider mb-1">Bank Name</span>
                    <span className="font-bold text-lg text-gray-800">Equity Bank</span> 
                  </div>
                  <div className="flex flex-col pb-3 border-b border-gray-100">
                    <span className="text-sm text-gray-500 uppercase tracking-wider mb-1">Account Name</span>
                    <span className="font-bold text-lg text-gray-800">Anubi Foundation CBO</span>
                  </div>
                  <div className="flex flex-col pb-3 border-b border-gray-100">
                    <span className="text-sm text-gray-500 uppercase tracking-wider mb-1">Paybill No</span>
                    <span className="font-mono font-bold text-xl text-green-800">247247</span>
                  </div>
                  <div className="flex flex-col pb-3">
                    <span className="text-sm text-gray-500 uppercase tracking-wider mb-1">Account No</span>
                    <span className="font-bold text-lg text-gray-800">676205</span>
                  </div>
                </div> 
              </div>
            </div>

            {/* ---- M-Pesa ---- */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 group hover:border-green-900 transition-all duration-300">
              <div className="bg-green-900 p-6 text-white flex items-center justify-center">
                <div>
                  <h3 className="text-2xl font-bold font-montserrat flex items-center gap-2">
                    <Smartphone className="w-6 h-6" /> M-Pesa
                  </h3>
                  <p className="text-green-200 text-sm opacity-90">Send Money or Buy Goods</p>
                </div>
              </div>

              <div className="p-8">
                <div className="space-y-4">
                  <div className="flex flex-col pb-3 border-b border-gray-100">
                    <span className="text-sm text-gray-500 uppercase tracking-wider mb-1">Send Money To</span>
                    <span className="font-mono font-bold text-xl text-green-800">0119 529 172</span>
                  </div>
                  <div className="flex flex-col pb-3">
                    <span className="text-sm text-gray-500 uppercase tracking-wider mb-1">Buy Goods Till Number</span>
                    <span className="font-bold text-lg text-gray-400 italic">To be provided</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-6 leading-relaxed">
                  On your M-Pesa menu, choose <strong>Send Money</strong> and enter the number above,
                  or use <strong>Lipa na M-Pesa &rarr; Buy Goods and Services</strong> once the till
                  number is published.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ================= IMPACT SECTION ================= */}
      <div className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 font-montserrat mb-4">See Your Impact</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Not sure how much to give? Here is exactly what your donation can achieve for the community.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {impactTiers.map((tier, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 hover:shadow-xl hover:border-lime-500 hover:-translate-y-1 transition-all duration-300 group">
              
              <div className="flex items-baseline gap-2 mb-2">
              </div>
              {/* Updated Title Color */}
              <h4 className="text-lg font-bold text-green-900 mb-3">{tier.title}</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                {tier.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Donate;