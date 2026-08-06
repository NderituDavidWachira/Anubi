import React from 'react';

const Donate = () => {
  const impactTiers = [
    {
      title: "School Supplies",
      desc: "Provides exercise books, pens, and pencils for one student for a whole term."
    },
    {
      title: "Sanitary Kit",
      desc: "Keeps a girl in school with a year's supply of sanitary towels and hygiene products."
    },
    {
      title: "Sports Gear",
      desc: "Purchases a football and uniform set for a local village team to boost talent."
    },
    {
      title: "School Fees",
      desc: "Pays partial tuition or exam fees for a vulnerable orphan student."
    }
  ];

  const mpesaSteps = [
    "Open M-Pesa menu",
    "Select Lipa na M-Pesa",
    "Select Buy Goods",
    "Enter Till No. 3502282",
    "Enter amount",
    "Enter PIN & send"
  ];

  const bankSteps = [
    "Open your banking app",
    "Select Bank Transfer",
    "Enter Paybill 247247",
    "Enter Account 676205",
    "Enter amount",
    "Confirm & send"
  ];

  return (
    <div className="font-sans text-gray-800 pt-16">

      <div className="relative py-24 md:py-32 flex items-center justify-center overflow-hidden">

        <div 
            className="absolute inset-0 bg-cover bg-center" 
            style={{ backgroundImage: "url('/images/slide13.jpg')" }} 
        ></div>

        {/* Dark Green Overlay with Multiply Blend */}
        <div className="absolute inset-0 bg-green-950/85 mix-blend-multiply"></div>

    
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

      {/* ---- Support Section: Two Columns ---- */}
      <div className="py-16 px-4 bg-gray-50 relative z-30">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 font-montserrat mb-4">Support</h2>
            <p className="text-gray-600">However you'd like to give, we've made it simple. Pick a method below and follow the steps next to it.</p>
          </div>

          <div className="space-y-8">

            <div className="grid lg:grid-cols-2 gap-8 items-stretch">

              {/* Bank Transfer Details */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 hover:border-green-900 transition-all duration-300">
                <div className="bg-green-900 p-6 text-white">
                  <h3 className="text-2xl font-bold font-montserrat">Bank Transfer</h3>
                  <p className="text-green-200 text-sm opacity-90">Local & international transfers</p>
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
                    <div className="flex flex-col">
                      <span className="text-sm text-gray-500 uppercase tracking-wider mb-1">Account No</span>
                      <span className="font-bold text-lg text-gray-800">676205</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bank Transfer Instructions */}
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 flex flex-col">
                <h4 className="text-lg font-bold text-gray-900 mb-1">How to send it</h4>
                <ol className="space-y-3">
                  {bankSteps.map((step, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-900 text-white text-xs font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                      <span className="text-gray-700 text-sm">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

            </div>

            <div className="grid lg:grid-cols-2 gap-8 items-stretch">

              {/* M-Pesa Details */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 hover:border-green-900 transition-all duration-300">
                <div className="bg-green-900 p-6 text-white">
                  <h3 className="text-2xl font-bold font-montserrat">M-Pesa</h3>
                  <p className="text-green-200 text-sm opacity-90">Buy Goods</p>
                </div>

                <div className="p-8">
                  <div className="flex flex-col">
                    <span className="text-sm text-gray-500 uppercase tracking-wider mb-1">Buy Goods Till Number</span>
                    <span className="font-mono font-bold text-xl text-green-800">3502282</span>
                  </div>
                </div>
              </div>

              
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 flex flex-col">
                <h4 className="text-lg font-bold text-gray-900 mb-1">How to send it</h4>
                <ol className="space-y-3">
                  {mpesaSteps.map((step, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-900 text-white text-xs font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                      <span className="text-gray-700 text-sm">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

            </div>
          </div>
        </div>
      </div>


      <div className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 font-montserrat mb-4">See Your Impact</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Not sure how much to give? Here's what your gift can actually do for someone in the community.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {impactTiers.map((tier, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 hover:shadow-xl hover:border-lime-500 hover:-translate-y-1 transition-all duration-300 group">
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