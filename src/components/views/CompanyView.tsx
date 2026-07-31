import React, { useState } from 'react';
import { IMAGES, JOURNEY_MILESTONES } from '../../data/mockData';

export const CompanyView: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Enterprise Account');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFullName('');
      setEmail('');
      setMessage('');
    }, 3000);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 md:px-12 bg-[#f9f9ff]">
      <div className="max-w-[1280px] mx-auto space-y-16">
        
        {/* Hero Section */}
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0048cd]/10 text-[#0048cd] font-semibold text-xs uppercase tracking-widest border border-[#0048cd]/20">
            <span class="material-symbols-outlined text-base">corporate_fare</span>
            <span>About AirTrack Logistics</span>
          </div>

          <h1 className="font-display text-4xl md:text-6xl font-extrabold text-[#141b2b] leading-tight">
            Global reach, <span className="gradient-text">Local heart.</span>
          </h1>

          <p className="text-[#424656] text-base md:text-lg leading-relaxed">
            We are more than a logistics company. We are the backbone of seamless international trade, empowering companies to reach global markets without friction.
          </p>
        </div>

        {/* Why Logistics Experts Choose Us */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-[#141b2b] p-8 rounded-3xl border border-[#141b2b]/5 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#0048cd]/10 text-[#0048cd] flex items-center justify-center font-bold">
              <span class="material-symbols-outlined text-2xl">verified_user</span>
            </div>
            <h3 className="font-display font-bold text-xl text-[#141b2b] dark:text-white">
              Absolute Reliability (99.8%)
            </h3>
            <p className="text-xs text-[#424656] leading-relaxed">
              Dual-redundancy charter flights and real-time biometric cargo scans guarantee peace of mind.
            </p>
          </div>

          <div className="bg-white dark:bg-[#141b2b] p-8 rounded-3xl border border-[#141b2b]/5 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#0048cd]/10 text-[#0048cd] flex items-center justify-center font-bold">
              <span class="material-symbols-outlined text-2xl">bolt</span>
            </div>
            <h3 className="font-display font-bold text-xl text-[#141b2b] dark:text-white">
              Unrivaled Speed
            </h3>
            <p className="text-xs text-[#424656] leading-relaxed">
              Automated customs pre-clearance reduces port dwell time by up to 75% on European and Transatlantic corridors.
            </p>
          </div>

          <div className="bg-white dark:bg-[#141b2b] p-8 rounded-3xl border border-[#141b2b]/5 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#0048cd]/10 text-[#0048cd] flex items-center justify-center font-bold">
              <span class="material-symbols-outlined text-2xl">public</span>
            </div>
            <h3 className="font-display font-bold text-xl text-[#141b2b] dark:text-white">
              Global Network (220+)
            </h3>
            <p className="text-xs text-[#424656] leading-relaxed">
              Connecting 220+ countries and territories through 4 primary gateway hubs in Zurich, New York, Dubai, and Singapore.
            </p>
          </div>
        </div>

        {/* Our Journey Milestones */}
        <div className="bg-white dark:bg-[#141b2b] rounded-3xl p-8 md:p-12 border border-[#141b2b]/5 shadow-sm space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0048cd]">OUR TIMELINE</span>
            <h2 className="font-display text-3xl font-extrabold text-[#141b2b] dark:text-white">
              Over Two Decades of Innovation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {JOURNEY_MILESTONES.map((m, idx) => (
              <div key={idx} className="space-y-3 relative">
                <div className="font-display text-3xl font-extrabold text-[#0048cd]">
                  {m.year}
                </div>
                <h4 className="font-bold text-base text-[#141b2b] dark:text-white">
                  {m.title}
                </h4>
                <p className="text-xs text-[#424656] dark:text-gray-400 leading-relaxed">
                  {m.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form & Global HQ Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white dark:bg-[#141b2b] rounded-3xl p-8 border border-[#141b2b]/5 shadow-sm space-y-6">
            <div>
              <span className="text-xs font-bold uppercase text-[#0048cd]">CONTACT AIRTRACK</span>
              <h3 className="font-display text-2xl font-extrabold text-[#141b2b] dark:text-white mt-1">
                Get in Touch with Our Global Desk
              </h3>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 text-emerald-800 text-center space-y-3">
                <span class="material-symbols-outlined text-4xl text-emerald-600">check_circle</span>
                <h4 className="font-bold text-lg">Message Received!</h4>
                <p className="text-xs">Thank you, {fullName}. An AirTrack logistics advisor will contact you within 2 business hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">FULL NAME</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alex Henderson"
                      className="w-full px-4 py-3 rounded-xl bg-[#f1f3ff] dark:bg-[#293040] border-none text-xs font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">WORK EMAIL</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#f1f3ff] dark:bg-[#293040] border-none text-xs font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">SUBJECT / DEPARTMENT</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#f1f3ff] dark:bg-[#293040] border-none text-xs font-medium"
                  >
                    <option>Enterprise Account</option>
                    <option>Rate Inquiry</option>
                    <option>Customs Support</option>
                    <option>Career Opportunities</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">MESSAGE</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your global cargo or dispatch needs..."
                    className="w-full px-4 py-3 rounded-xl bg-[#f1f3ff] dark:bg-[#293040] border-none text-xs font-medium"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#0048cd] hover:bg-[#0e5eff] text-white rounded-xl font-bold text-sm shadow-md shadow-[#0048cd]/20 transition-all flex items-center justify-center gap-2"
                >
                  <span class="material-symbols-outlined text-lg">send</span>
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

          {/* Zurich HQ & Instant Links */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-[#141b2b] rounded-3xl p-6 border border-[#141b2b]/5 shadow-sm space-y-4">
              <h4 className="font-display font-bold text-lg text-[#141b2b] dark:text-white">
                Global Headquarters (Zurich)
              </h4>
              <p className="text-xs text-gray-500">
                AirTrack World Center, Airportstrasse 100, 8058 Zurich Airport, Switzerland
              </p>

              <div className="relative h-44 rounded-2xl overflow-hidden border border-gray-200">
                <img 
                  src={IMAGES.hqMap} 
                  alt="Zurich HQ Map" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <span className="px-3 py-1.5 rounded-full bg-white text-[#0048cd] text-xs font-bold shadow-lg flex items-center gap-1">
                    <span class="material-symbols-outlined text-base">location_on</span>
                    AirTrack HQ Zurich
                  </span>
                </div>
              </div>
            </div>

            {/* Connect Instantly */}
            <div className="bg-white dark:bg-[#141b2b] rounded-3xl p-6 border border-[#141b2b]/5 shadow-sm space-y-4">
              <h4 className="font-display font-bold text-base text-[#141b2b] dark:text-white">
                Connect Instantly
              </h4>

              <div className="grid grid-cols-2 gap-3 text-xs font-bold">
                <button onClick={() => alert('Opening WhatsApp AirTrack Business Desk...')} className="p-3 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors flex items-center gap-2">
                  <span class="material-symbols-outlined text-lg">chat</span>
                  <span>WhatsApp</span>
                </button>

                <button onClick={() => alert('Opening AirTrack LinkedIn page...')} className="p-3 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors flex items-center gap-2">
                  <span class="material-symbols-outlined text-lg">share</span>
                  <span>LinkedIn</span>
                </button>

                <button onClick={() => alert('Opening Zurich Schedule Call portal...')} className="p-3 rounded-xl bg-purple-50 text-purple-700 hover:bg-purple-100 transition-colors flex items-center gap-2">
                  <span class="material-symbols-outlined text-lg">calendar_today</span>
                  <span>Schedule Call</span>
                </button>

                <button onClick={() => alert('Opening Help Center...')} className="p-3 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors flex items-center gap-2">
                  <span class="material-symbols-outlined text-lg">help</span>
                  <span>Help Center</span>
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
