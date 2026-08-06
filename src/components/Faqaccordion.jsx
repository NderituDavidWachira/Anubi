import React, { useState } from 'react';

const faqData = [
  {
    id: 'about',
    label: 'About Anubi Foundation',
    items: [
      {
        q: 'What is Anubi Foundation?',
        a: 'Anubi Foundation is a registered Community-Based Organization (CBO) committed to improving the wellbeing and livelihoods of children, youth and communities in Kenya through education, sports development, advocacy and sustainable community development.',
      },
      {
        q: 'What does the slogan "Building Tomorrow Together" mean?',
        a: 'Our slogan reflects our belief that lasting community transformation is achieved through collaboration. We work with communities, government, development partners, volunteers and donors to create sustainable opportunities and build a better future for all.',
      },
      {
        q: 'Where is Anubi Foundation located?',
        a: 'Our headquarters are located at Dunga Comprehensive School, Homa Bay – Mbita Road, P.O. Box 266-40300, Homa Bay, Kenya. Tel: 0119529172. Email: anubifoundationcbo@gmail.com.',
      },
    ],
  },
  {
    id: 'programs',
    label: 'Programs & Beneficiaries',
    items: [
      {
        q: 'What programs does Anubi Foundation implement?',
        a: 'We implement four key programmes: Education and Capacity Building, Sports and Talent Development, Advocacy and Social Justice, and Community Development.',
      },
      {
        q: 'Who benefits from your programmes?',
        a: 'Our programmes primarily serve children and youth, vulnerable learners, women and single mothers, persons with disabilities (PWDs), schools and learning institutions, community groups, and vulnerable households.',
      },
      {
        q: 'Do you provide bursaries?',
        a: 'Yes. Through our Education Support Programme, we provide bursaries and educational assistance to deserving learners from vulnerable backgrounds, subject to available resources and established selection criteria.',
      },
      {
        q: 'How do you identify beneficiaries?',
        a: "Beneficiaries are identified through community engagement, referrals from schools and local leaders, needs assessments and transparent selection processes guided by the Foundation's policies.",
      },
    ],
  },
  {
    id: 'membership',
    label: 'Membership',
    items: [
      {
        q: 'How can I become a member?',
        a: "You can become a member by completing the online Membership Registration Form available on our website and paying the registration fee of Kshs. 200. Applications are reviewed in accordance with the Foundation's Constitution.",
      },
      {
        q: 'Is the registration fee refundable?',
        a: 'No. The registration fee of Kshs. 200 is a one-time, non-refundable administrative fee.',
      },
      {
        q: 'What are the benefits of becoming a member?',
        a: 'Members can participate in Foundation activities, contribute to community development initiatives, volunteer in programmes, receive organizational updates, and support decision-making as provided for in the Constitution.',
      },
    ],
  },
  {
    id: 'volunteering',
    label: 'Volunteering & Partnerships',
    items: [
      {
        q: 'How can I become a volunteer?',
        a: 'Complete the Volunteer Registration Form available on our website. We welcome individuals from diverse professional backgrounds who are passionate about serving communities.',
      },
      {
        q: 'Can my organization partner with Anubi Foundation?',
        a: 'Yes. We welcome partnerships with government institutions, NGOs, corporate organizations, educational institutions, faith-based organizations, development partners and community groups.',
      },
      {
        q: 'What partnership opportunities are available?',
        a: 'Partners can collaborate through joint community projects, programme sponsorship, technical support, capacity building, research and innovation, resource mobilization, and Corporate Social Responsibility (CSR) initiatives.',
      },
    ],
  },
  {
    id: 'donations',
    label: 'Donations & Support',
    items: [
      {
        q: 'How can I support Anubi Foundation?',
        a: 'You can support our work by making financial donations, sponsoring a child or programme, donating learning materials or equipment, volunteering your expertise, becoming a development partner, or supporting fundraising initiatives.',
      },
      {
        q: 'How are donations utilized?',
        a: "All donations are used to support approved programmes and projects in accordance with the Foundation's budget, policies and governance framework. We are committed to accountability, transparency and responsible stewardship of all resources.",
      },
      {
        q: 'Can I donate from outside Kenya?',
        a: 'Yes. We welcome support from individuals and organizations both within Kenya and internationally. Please contact us for available donation channels.',
      },
    ],
  },
  {
    id: 'governance',
    label: 'Governance & Accountability',
    items: [
      {
        q: 'How is Anubi Foundation governed?',
        a: 'The Foundation is overseen by a duly constituted Board that provides strategic direction, policy oversight and fiduciary responsibility. Daily operations are managed by a Secretariat led by the Chief Executive Officer.',
      },
      {
        q: 'How do you ensure transparency and accountability?',
        a: 'We maintain sound governance through strong financial controls, Board oversight, regular reporting, monitoring and evaluation, compliance with applicable laws and regulations, and stakeholder engagement and accountability.',
      },
    ],
  },
  {
    id: 'contact',
    label: 'Contact & Feedback',
    items: [
      {
        q: 'How can I contact Anubi Foundation?',
        a: 'Anubi Foundation Community-Based Organization, Dunga Comprehensive School, Homa Bay – Mbita Road, P.O. Box 266-40300, Homa Bay, Kenya. Telephone: 0119529172. Email: anubifoundationcbo@gmail.com.',
      },
      {
        q: 'How can I provide feedback or report a concern?',
        a: 'We welcome suggestions, compliments, complaints and reports from community members, beneficiaries, partners and stakeholders. You can reach us by phone, email, or through the Contact Us page on our website. All feedback is handled confidentially and professionally.',
      },
    ],
  },
  {
    id: 'general',
    label: 'General Information',
    items: [
      {
        q: 'How can I stay updated on Foundation activities?',
        a: 'Follow our official website and social media platforms, including Facebook, Instagram, X and YouTube, where we regularly publish programme updates, success stories, announcements, events, and volunteer and partnership opportunities.',
      },
      {
        q: 'How can I learn more about Anubi Foundation?',
        a: 'You can explore our website to learn about our programmes, governance, impact, strategic partnerships and ways to get involved. You may also contact our office directly for additional information or collaboration opportunities.',
      },
    ],
  },
];

// Flattened so a single question id is unique across the whole page —
// lets us open one question at a time without tab-switching state.
function questionId(catId, i) {
  return `${catId}-${i}`;
}

const FAQAccordion = () => {
  const [openId, setOpenId] = useState(questionId('about', 0));

  const toggle = (id) => setOpenId((cur) => (cur === id ? null : id));

  return (
    <div id="faqs" className="py-20 px-4 scroll-mt-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 max-w-2xl">
          <span className="text-lime-600 font-bold uppercase tracking-wider text-xs">Support</span>
          <h2 className="text-3xl font-bold text-gray-900 font-montserrat mt-2 mb-3">
            Frequently asked questions
          </h2>
          <p className="text-gray-600">
            Common questions about our programmes, membership, volunteering, donations and governance.
            Don't see yours here? <a href="/contact" className="text-green-800 underline decoration-lime-400 decoration-2 underline-offset-2 hover:text-lime-600">Get in touch</a>.
          </p>
        </div>

        <div className="space-y-12">
          {faqData.map((cat) => (
            <div key={cat.id} className="grid md:grid-cols-[220px_1fr] gap-4 md:gap-10">
              {/* Category label — sticky sidebar on desktop */}
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide md:sticky md:top-24 md:self-start">
                {cat.label}
              </h3>

              {/* Questions */}
              <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
                {cat.items.map((item, i) => {
                  const id = questionId(cat.id, i);
                  const isOpen = openId === id;
                  return (
                    <div key={id}>
                      <button
                        type="button"
                        onClick={() => toggle(id)}
                        aria-expanded={isOpen}
                        className="w-full flex items-start justify-between gap-6 text-left py-4"
                      >
                        <span className={`text-[15px] leading-snug ${isOpen ? 'text-green-900 font-semibold' : 'text-gray-800 font-medium'}`}>
                          {item.q}
                        </span>
                        <span className="flex-shrink-0 text-xl leading-none text-lime-600 font-light w-4 text-center mt-0.5">
                          {isOpen ? '\u2212' : '+'}
                        </span>
                      </button>
                      {isOpen && (
                        <p className="text-gray-600 text-[15px] leading-relaxed pb-4 max-w-2xl">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQAccordion;