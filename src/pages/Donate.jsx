import React from 'react';
import { 
  Heart, CreditCard, Smartphone, CheckCircle2, 
  ShieldCheck, Globe, BookOpen, Utensils, 
  Trophy 
} from 'lucide-react';

const Donate = () => {
  // Impact Tiers Data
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
           <div className="inline-block bg-lime-500/20 text-lime-300 border border-lime-400/30 rounded-full px-4 py-1 mb-4 text-xs md:text-sm font-bold tracking-widest uppercase backdrop-blur-sm">
             Your Support Matters
           </div>
           <h1 className="text-3xl md:text-5xl font-extrabold mb-4 font-montserrat tracking-tight leading-tight">
             Invest in the Future of <br/> <span className="text-lime-400">Kenya Youth</span>
           </h1>
           <p className="text-base md:text-lg text-gray-100 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">
             100% of your donation goes directly towards our programs. From school fees to sports equipment, your contribution creates tangible, lasting change.
           </p>
        </div>
      </div>

      {/* ================= PAYMENT METHODS SECTION ================= */}
      {/* -mt-10 pulls it up slightly into the gradient fade */}
      <div className="py-16 px-4 bg-gray-50 relative z-30">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 font-montserrat mb-4">Payment Methods</h2>
            <p className="text-gray-600">Choose a secure and convenient way to send your support.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            
            {/* M-PESA CARD (Kept Green as it is standard M-PESA brand, but refined) */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 relative group hover:border-green-500 transition-all duration-300">
              <div className="bg-green-600 p-6 text-white flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold font-montserrat">M-PESA</h3>
                  <p className="text-green-100 text-sm opacity-90">Send money instantly via Mobile</p>
                </div>
                <Smartphone className="w-10 h-10 text-green-200" />
              </div>
              
              <div className="p-8">
                <div className="space-y-6">
                  <div className="bg-green-50 rounded-xl p-5 border border-green-100">
                    <p className="text-xs font-bold text-green-700 uppercase tracking-wide mb-2">Option 1: Paybill</p>
                    <div className="flex justify-between items-center border-b border-green-200 pb-2 mb-2">
                      <span className="text-gray-600">Business No.</span>
                      <span className="font-mono font-bold text-xl text-gray-800">3456</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Account No.</span>
                      <span className="font-mono font-bold text-lg text-gray-800">Name</span>
                    </div>
                  </div>

                  <div className="bg-green-50 rounded-xl p-5 border border-green-100">
                    <p className="text-xs font-bold text-green-700 uppercase tracking-wide mb-2">Option 2: Send Money</p>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Phone No.</span>
                      <span className="font-mono font-bold text-xl text-gray-800">0718 626 733</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-2 text-right">Anubi Foundation Treasurer</p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <p className="text-sm text-gray-500 italic flex items-center">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />
                    You will receive an SMS confirmation instantly.
                  </p>
                </div>
              </div>
            </div>

            {/* BANK TRANSFER CARD (Updated from Blue to Dark Green/Forest) */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 group hover:border-green-900 transition-all duration-300">
              <div className="bg-green-900 p-6 text-white flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold font-montserrat">Bank Transfer</h3>
                  <p className="text-green-200 text-sm opacity-90">Local & International Transfers</p>
                </div>
                <CreditCard className="w-10 h-10 text-lime-400" />
              </div>
              
              <div className="p-8">
                <div className="space-y-4">
                  <div className="flex flex-col pb-3 border-b border-gray-100">
                    <span className="text-sm text-gray-500 uppercase tracking-wider mb-1">Bank Name</span>
                    <span className="font-bold text-lg text-gray-800">Equity</span> 
                  </div>
                  <div className="flex flex-col pb-3 border-b border-gray-100">
                    <span className="text-sm text-gray-500 uppercase tracking-wider mb-1">Account Name</span>
                    <span className="font-bold text-lg text-gray-800">Anubi Foundation CBO</span>
                  </div>
                  <div className="flex flex-col pb-3 border-b border-gray-100">
                    <span className="text-sm text-gray-500 uppercase tracking-wider mb-1">Account Number</span>
                    {/* Changed number color to Green */}
                    <span className="font-mono font-bold text-xl text-green-800">3456</span>
                  </div>
                  <div className="flex flex-col pb-3">
                    <span className="text-sm text-gray-500 uppercase tracking-wider mb-1">Branch</span>
                    <span className="font-bold text-lg text-gray-800">Homa Bay Branch</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100">
                  
                </div>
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