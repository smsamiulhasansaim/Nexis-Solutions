
import React from 'react';
import { COMPANY_NAME } from '../constants';

const Privacy: React.FC = () => {
  return (
    <div className="pt-24 pb-20">
      <section className="bg-slate-50 py-16 px-4 border-b border-slate-200 mb-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-slate-900 mb-4 text-center">Privacy & Terms</h1>
          <p className="text-slate-500 text-center">Last updated: October 2023</p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 space-y-12">
        <article className="prose prose-slate max-w-none">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">1. Privacy Policy</h2>
          <p className="text-slate-600 mb-4 leading-relaxed">
            At {COMPANY_NAME}, we take your privacy seriously. This policy describes how we collect, use, and protect your personal information when you use our website and services.
          </p>
          <div className="space-y-4">
            <h3 className="font-bold text-slate-800">Data We Collect:</h3>
            <ul className="list-disc pl-5 text-slate-600 space-y-2">
              <li>Contact info (Name, Email, Phone) via forms</li>
              <li>Usage data (IP address, browser type) via cookies</li>
              <li>Client information provided during consultation</li>
            </ul>
          </div>
        </article>

        <article className="prose prose-slate max-w-none">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">2. Terms of Service</h2>
          <p className="text-slate-600 mb-4 leading-relaxed">
            By accessing this website, you agree to be bound by these terms. If you disagree with any part of these terms, you may not access the service.
          </p>
          <div className="space-y-4">
            <h3 className="font-bold text-slate-800">Our Commitments:</h3>
            <p className="text-slate-600 leading-relaxed">
              We provide professional consulting based on the current market data available. While we strive for accuracy, all strategic advice is provided for informational purposes and results may vary based on market conditions.
            </p>
          </div>
        </article>

        <article className="prose prose-slate max-w-none">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">3. Cookies & Tracking</h2>
          <p className="text-slate-600 leading-relaxed">
            We use essential cookies to ensure our website functions correctly. We may also use analytical cookies to help us improve the user experience. You can opt-out of non-essential cookies via your browser settings.
          </p>
        </article>

        <div className="bg-blue-50 p-8 rounded-2xl text-center">
          <p className="text-blue-900 font-medium mb-4">Have questions about your data?</p>
          <a href="mailto:privacy@nexissolutions.com" className="text-blue-600 font-bold hover:underline">privacy@nexissolutions.com</a>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
