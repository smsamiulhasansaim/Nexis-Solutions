
import React from 'react';
import { ICONS } from '../constants';

const Services: React.FC = () => {
  const services = [
    {
      title: "Business Strategy",
      desc: "Comprehensive market analysis and growth roadmaps designed for long-term sustainability and profitability.",
      icon: ICONS.Strategy,
      features: ["Market Penetration", "Competitive Analysis", "M&A Advisory"]
    },
    {
      title: "Digital Transformation",
      desc: "Modernizing legacy systems and workflows to leverage the power of AI, Automation, and Cloud Computing.",
      icon: ICONS.Digital,
      features: ["Legacy Migration", "Process Automation", "Enterprise Software"]
    },
    {
      title: "Operational Excellence",
      desc: "Streamlining internal processes to reduce overhead while maintaining peak output and quality.",
      icon: ICONS.Operations,
      features: ["Supply Chain Optimization", "Lean Management", "Quality Assurance"]
    },
    {
      title: "Cloud Infrastructure",
      desc: "High-performance, secure, and cost-effective cloud setups across AWS, Azure, and Google Cloud.",
      icon: ICONS.Cloud,
      features: ["Multi-cloud Setup", "DevOps Consulting", "Serverless Architecture"]
    },
    {
      title: "Data & Analytics",
      desc: "Turning raw business data into actionable insights through advanced visualization and modeling.",
      icon: ICONS.Analysis,
      features: ["BI Dashboards", "Predictive Modeling", "Consumer Insights"]
    },
    {
      title: "Training & Development",
      desc: "Custom corporate training programs to upskill your workforce for the digital age.",
      icon: ICONS.Training,
      features: ["Executive Coaching", "Skills Workshops", "E-Learning Portals"]
    }
  ];

  return (
    <div className="pt-24 pb-20">
      <section className="bg-slate-50 py-20 px-4 border-b border-slate-200">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Our Solutions</h1>
          <p className="text-slate-600 text-lg max-w-3xl mx-auto">
            We offer a full suite of professional consulting and technical services tailored to meet the unique challenges of your industry.
          </p>
        </div>
      </section>

      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, i) => (
              <div key={i} className="flex flex-col bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-blue-200 hover:bg-white hover:shadow-2xl transition-all duration-300 group">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-blue-600/20 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-8 flex-grow leading-relaxed">
                  {service.desc}
                </p>
                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Core Expertise</p>
                  {service.features.map((f, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-sm font-medium text-slate-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
                <button className="mt-10 w-full py-4 bg-transparent border-2 border-slate-200 text-slate-900 rounded-xl font-bold hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-all">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-slate-900 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How We Work</h2>
            <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", desc: "We sit down to understand your business, challenges, and goals." },
              { step: "02", title: "Strategy", desc: "Our team crafts a custom roadmap with clear milestones." },
              { step: "03", title: "Execution", desc: "We implement the solution using industry-best practices." },
              { step: "04", title: "Optimization", desc: "Continuous monitoring and refinement to ensure results." }
            ].map((p, i) => (
              <div key={i} className="relative p-8 bg-slate-800 rounded-2xl border border-slate-700">
                <span className="text-5xl font-extrabold text-blue-600/20 absolute top-4 right-4">{p.step}</span>
                <h3 className="text-xl font-bold text-white mb-4 relative z-10">{p.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed relative z-10">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
