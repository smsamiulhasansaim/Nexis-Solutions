
import React from 'react';
import { COMPANY_NAME } from '../constants';

const About: React.FC = () => {
  return (
    <div className="pt-24">
      {/* Page Header */}
      <section className="bg-slate-900 py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">The Legacy of {COMPANY_NAME}</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Founded in 2012, we've helped hundreds of businesses navigate the complexities of the modern marketplace.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200"
                className="rounded-3xl shadow-2xl relative z-10"
                alt="Our Team Working"
              />
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-blue-100 rounded-full -z-0"></div>
            </div>
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Mission</h2>
                <p className="text-slate-600 leading-relaxed">
                  To empower organizations by providing them with the strategic clarity, technical prowess, and innovative edge needed to excel in an ever-changing world. We believe in building partnerships, not just client lists.
                </p>
              </div>
              <div className="p-8 bg-slate-50 rounded-2xl border-l-4 border-blue-600">
                <h2 className="text-xl font-bold text-slate-900 mb-4">Our Core Values</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['Integrity First', 'Innovation Driven', 'Client Centric', 'Data Validated', 'Sustainability', 'Global Perspective'].map((value) => (
                    <li key={value} className="flex items-center space-x-2 text-slate-700">
                      <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="font-medium">{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Successful Projects", value: "1,200+" },
              { label: "Expert Consultants", value: "85+" },
              { label: "Global Offices", value: "12" },
              { label: "Client Satisfaction", value: "99%" }
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-4xl font-extrabold text-blue-600 mb-2">{stat.value}</p>
                <p className="text-slate-500 font-medium uppercase tracking-wider text-xs">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-24 bg-white px-4">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Meet the Leadership</h2>
          <p className="text-slate-500">The minds behind our strategic excellence.</p>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { name: "Sarah J. Peterson", role: "CEO & Founder", image: "https://picsum.photos/400/500?random=1" },
            { name: "Michael Chang", role: "Chief Strategy Officer", image: "https://picsum.photos/400/500?random=2" },
            { name: "David Miller", role: "VP of Digital Innovation", image: "https://picsum.photos/400/500?random=3" }
          ].map((member, i) => (
            <div key={i} className="group">
              <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-6">
                <img src={member.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={member.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <div className="flex space-x-4">
                    <div className="w-8 h-8 rounded-full bg-blue-600"></div>
                    <div className="w-8 h-8 rounded-full bg-blue-600"></div>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
              <p className="text-blue-600 font-medium">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
