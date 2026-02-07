
import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_NAME, PHONE_NUMBER, WHATSAPP_NUMBER, ICONS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000"
            className="w-full h-full object-cover"
            alt="Modern Office"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-slate-900/40"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-600/20 border border-blue-500/30 rounded-full mb-6">
              <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
              <span className="text-blue-400 text-xs font-bold uppercase tracking-wider">Trusted by 500+ Enterprises</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              Empowering Your Business Through <span className="text-blue-500">Innovation</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
              Nexis Solutions provides high-tier consulting services to help your business scale, optimize, and dominate in the digital era.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="inline-flex justify-center items-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition-all transform hover:-translate-y-1 shadow-xl shadow-blue-900/20"
              >
                Book Free Consultation
              </Link>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                className="inline-flex justify-center items-center bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold transition-all"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-slate-400 text-sm font-semibold uppercase tracking-widest mb-8">Powering Growth For</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
            {['TechCorp', 'GlobalEdge', 'InnovaSystems', 'SkylineInc', 'BluePrint'].map((logo) => (
              <span key={logo} className="text-2xl font-bold text-slate-600 font-heading">{logo}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Why Businesses Choose Nexis</h2>
            <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full mb-6"></div>
            <p className="text-slate-600 text-lg">We don't just give advice; we deliver results. Our approach is data-driven, client-focused, and results-oriented.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: "Expert Strategy",
                desc: "Our consultants bring decades of collective experience in top-tier market positioning and corporate growth.",
                icon: ICONS.Strategy,
              },
              {
                title: "Scalable Tech",
                desc: "We help you leverage the latest in cloud computing and automation to ensure your infrastructure grows with you.",
                icon: ICONS.Cloud,
              },
              {
                title: "Data Analytics",
                desc: "Deep-dive analysis into your business metrics to find untapped opportunities and mitigate potential risks.",
                icon: ICONS.Analysis,
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-slate-100">
                <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-24 -mr-24 w-96 h-96 bg-blue-500 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-24 -ml-24 w-96 h-96 bg-blue-400 rounded-full opacity-20 blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Transform Your Business?</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
            Contact us today for a free, no-obligation strategy session with our senior consultants. Let's build the future together.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="bg-white text-blue-600 hover:bg-slate-100 px-10 py-4 rounded-xl font-bold transition-all transform hover:scale-105 shadow-lg">
              Contact Us Now
            </Link>
            <a href={`tel:${PHONE_NUMBER}`} className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-10 py-4 rounded-xl font-bold transition-all">
              Call {PHONE_NUMBER}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
