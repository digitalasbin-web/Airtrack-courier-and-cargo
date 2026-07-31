import React, { useState } from 'react';
import { IMAGES } from '../../data/mockData';
import { ShaderCanvas } from '../ShaderCanvas';
import { NavTab } from '../../types';

interface HomeViewProps {
  onTrack: (trackingId: string) => void;
  onSelectTab: (tab: NavTab) => void;
  onOpenShipModal: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onTrack,
  onSelectTab,
  onOpenShipModal
}) => {
  const [trackingInput, setTrackingInput] = useState('');

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingInput.trim()) {
      onTrack(trackingInput.trim());
    } else {
      onTrack('#AT-984210');
    }
  };

  return (
    <div className="relative min-h-screen pt-24">
      {/* Background Shader animation */}
      <ShaderCanvas className="fixed inset-0 w-full h-full pointer-events-none opacity-40 z-0" />

      {/* Hero Section */}
      <section className="relative z-10 px-4 md:px-16 pt-12 pb-20 max-w-[1280px] mx-auto text-center">
        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0048cd]/10 text-[#0048cd] font-semibold text-xs uppercase tracking-widest mb-6 backdrop-blur-md border border-[#0048cd]/20">
          <span className="w-2 h-2 rounded-full bg-[#0e5eff] animate-ping" />
          <span>Next-Gen Global Logistics Engine</span>
        </div>

        {/* Hero Title */}
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold text-[#141b2b] tracking-tight max-w-4xl mx-auto leading-[1.08] mb-6">
          Send Anything, <span className="gradient-text">Anywhere.</span>
        </h1>

        <p className="text-[#424656] text-base md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
          Real-time global tracking, automated customs clearing, and high-frequency air & sea cargo lanes engineered for zero delay.
        </p>

        {/* Tracking Input Glass Bar */}
        <div className="max-w-2xl mx-auto mb-16">
          <form 
            onSubmit={handleTrackSubmit}
            className="glass-card p-2 md:p-3 rounded-2xl shadow-xl flex flex-col sm:flex-row items-center gap-3 border border-white/60"
          >
            <div className="flex items-center gap-3 px-4 py-3 w-full sm:w-auto flex-1">
              <span class="material-symbols-outlined text-[#0048cd] text-2xl">location_searching</span>
              <input
                type="text"
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                placeholder="Enter Tracking Number (e.g. #AT-984210)"
                className="w-full bg-transparent text-[#141b2b] placeholder-[#424656]/60 font-medium text-base outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto bg-[#0048cd] hover:bg-[#0e5eff] text-white px-8 py-4 rounded-xl font-bold text-base transition-all shadow-lg shadow-[#0048cd]/25 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-100"
            >
              <span>Track</span>
              <span class="material-symbols-outlined text-xl">arrow_forward</span>
            </button>
          </form>

          {/* Quick sample chips */}
          <div className="flex items-center justify-center gap-2 mt-3 text-xs text-[#424656]">
            <span>Try sample tracking IDs:</span>
            <button 
              onClick={() => { setTrackingInput('#AT-984210'); onTrack('#AT-984210'); }}
              className="font-mono text-[#0048cd] hover:underline bg-white/60 px-2 py-0.5 rounded"
            >
              #AT-984210
            </button>
            <button 
              onClick={() => { setTrackingInput('#AT-984215'); onTrack('#AT-984215'); }}
              className="font-mono text-[#0048cd] hover:underline bg-white/60 px-2 py-0.5 rounded"
            >
              #AT-984215
            </button>
          </div>
        </div>

        {/* 3 Floating Glass Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="glass-card p-6 rounded-3xl shadow-lg border border-white/50 hover:-translate-y-1 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-[#0048cd]/10 text-[#0048cd] flex items-center justify-center mb-4 group-hover:bg-[#0048cd] group-hover:text-white transition-all">
              <span class="material-symbols-outlined text-2xl">flight_takeoff</span>
            </div>
            <h3 className="font-display font-bold text-xl text-[#141b2b] mb-2">International Express</h3>
            <p className="text-[#424656] text-sm leading-relaxed mb-4">
              Priority air corridor dispatch to over 220 countries with guaranteed 24-48 hour delivery windows.
            </p>
            <button 
              onClick={() => onSelectTab('network')}
              className="text-[#0048cd] font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all"
            >
              <span>Calculate Rate</span>
              <span class="material-symbols-outlined text-base">arrow_forward</span>
            </button>
          </div>

          <div className="glass-card p-6 rounded-3xl shadow-lg border border-white/50 hover:-translate-y-1 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-[#0048cd]/10 text-[#0048cd] flex items-center justify-center mb-4 group-hover:bg-[#0048cd] group-hover:text-white transition-all">
              <span class="material-symbols-outlined text-2xl">local_shipping</span>
            </div>
            <h3 className="font-display font-bold text-xl text-[#141b2b] mb-2">Domestic Cargo</h3>
            <p className="text-[#424656] text-sm leading-relaxed mb-4">
              Consolidated ground & rail freight services for enterprise bulk transport with full GPS telematics.
            </p>
            <button 
              onClick={onOpenShipModal}
              className="text-[#0048cd] font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all"
            >
              <span>Book Courier</span>
              <span class="material-symbols-outlined text-base">arrow_forward</span>
            </button>
          </div>

          <div className="glass-card p-6 rounded-3xl shadow-lg border border-white/50 hover:-translate-y-1 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-[#0048cd]/10 text-[#0048cd] flex items-center justify-center mb-4 group-hover:bg-[#0048cd] group-hover:text-white transition-all">
              <span class="material-symbols-outlined text-2xl">warehouse</span>
            </div>
            <h3 className="font-display font-bold text-xl text-[#141b2b] mb-2">Smart Warehousing</h3>
            <p className="text-[#424656] text-sm leading-relaxed mb-4">
              Robotic fulfillment nodes in major trade hubs with instant custom compliance clearance.
            </p>
            <button 
              onClick={() => onSelectTab('solutions')}
              className="text-[#0048cd] font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all"
            >
              <span>Explore Solutions</span>
              <span class="material-symbols-outlined text-base">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="relative z-10 px-4 md:px-16 py-20 bg-white/70 backdrop-blur-md border-y border-[#141b2b]/5">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-[#0048cd] font-bold text-xs uppercase tracking-widest block mb-2">PRECISION LOGISTICS</span>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#141b2b]">
                Engineered for Global Scale
              </h2>
            </div>
            <p className="text-[#424656] text-sm md:text-base max-w-md mt-4 md:mt-0">
              Four specialized transport channels tailored for high-priority parcels, heavy freight, and urgent temperature-controlled medical cargo.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Air Freight */}
            <div className="bg-[#f9f9ff] rounded-3xl overflow-hidden border border-[#141b2b]/5 shadow-md hover:shadow-xl transition-all group flex flex-col justify-between">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={IMAGES.airFreight} 
                  alt="Air Freight" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 text-white font-display font-bold text-lg">
                  Air Freight
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <p className="text-[#424656] text-xs leading-relaxed mb-4">
                  Direct runway loading and scheduled charter cargo across 400+ international airport gateways.
                </p>
                <div className="flex items-center justify-between text-xs font-semibold text-[#0048cd]">
                  <span>24-48 Hours</span>
                  <button onClick={onOpenShipModal} className="hover:underline flex items-center gap-1">
                    <span>Dispatch</span>
                    <span class="material-symbols-outlined text-sm">east</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Cargo Shipping */}
            <div className="bg-[#f9f9ff] rounded-3xl overflow-hidden border border-[#141b2b]/5 shadow-md hover:shadow-xl transition-all group flex flex-col justify-between">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={IMAGES.cargoShipping} 
                  alt="Cargo Shipping" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 text-white font-display font-bold text-lg">
                  Maritime Cargo
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <p className="text-[#424656] text-xs leading-relaxed mb-4">
                  Full container load (FCL) & less than container load (LCL) freight with live satellite oceanic positioning.
                </p>
                <div className="flex items-center justify-between text-xs font-semibold text-[#0048cd]">
                  <span>7-14 Days</span>
                  <button onClick={onOpenShipModal} className="hover:underline flex items-center gap-1">
                    <span>Dispatch</span>
                    <span class="material-symbols-outlined text-sm">east</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Express Delivery */}
            <div className="bg-[#f9f9ff] rounded-3xl overflow-hidden border border-[#141b2b]/5 shadow-md hover:shadow-xl transition-all group flex flex-col justify-between">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={IMAGES.expressDelivery} 
                  alt="Express Delivery" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 text-white font-display font-bold text-lg">
                  Express Delivery
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <p className="text-[#424656] text-xs leading-relaxed mb-4">
                  Door-to-door courier dispatch with real-time biometric signature confirmation upon arrival.
                </p>
                <div className="flex items-center justify-between text-xs font-semibold text-[#0048cd]">
                  <span>Next Day Air</span>
                  <button onClick={onOpenShipModal} className="hover:underline flex items-center gap-1">
                    <span>Dispatch</span>
                    <span class="material-symbols-outlined text-sm">east</span>
                  </button>
                </div>
              </div>
            </div>

            {/* International Courier */}
            <div className="bg-[#f9f9ff] rounded-3xl overflow-hidden border border-[#141b2b]/5 shadow-md hover:shadow-xl transition-all group flex flex-col justify-between">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={IMAGES.intlCourier} 
                  alt="International Courier" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 text-white font-display font-bold text-lg">
                  Intl Courier
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <p className="text-[#424656] text-xs leading-relaxed mb-4">
                  Dedicated diplomatic pouch and confidential document pouch transport under chain-of-custody protocols.
                </p>
                <div className="flex items-center justify-between text-xs font-semibold text-[#0048cd]">
                  <span>Same Day/24h</span>
                  <button onClick={onOpenShipModal} className="hover:underline flex items-center gap-1">
                    <span>Dispatch</span>
                    <span class="material-symbols-outlined text-sm">east</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Stats Grid Section */}
      <section className="relative z-10 px-4 md:px-16 py-20 max-w-[1280px] mx-auto">
        <div className="glass-card rounded-3xl p-8 md:p-12 border border-white/60 shadow-xl grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div>
            <div className="font-display text-3xl md:text-5xl font-extrabold text-[#0048cd] mb-1">220+</div>
            <div className="text-[#424656] text-xs md:text-sm font-semibold uppercase tracking-wider">Countries Covered</div>
          </div>
          <div>
            <div className="font-display text-3xl md:text-5xl font-extrabold text-[#0048cd] mb-1">1.5M</div>
            <div className="text-[#424656] text-xs md:text-sm font-semibold uppercase tracking-wider">Shipments / Month</div>
          </div>
          <div>
            <div className="font-display text-3xl md:text-5xl font-extrabold text-[#0048cd] mb-1">99.9%</div>
            <div className="text-[#424656] text-xs md:text-sm font-semibold uppercase tracking-wider">On-Time Accuracy</div>
          </div>
          <div>
            <div className="font-display text-3xl md:text-5xl font-extrabold text-[#0048cd] mb-1">12,000+</div>
            <div className="text-[#424656] text-xs md:text-sm font-semibold uppercase tracking-wider">Active Logistics Partners</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-4 md:px-16 pb-20 max-w-[1280px] mx-auto">
        <div className="bg-gradient-to-r from-[#0048cd] to-[#0e5eff] rounded-3xl p-8 md:p-16 text-white text-center shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="font-display text-3xl md:text-5xl font-extrabold leading-tight">
              Ready to Expand Your Business Borders?
            </h2>
            <p className="text-white/80 text-base md:text-lg">
              Get custom enterprise shipping rates or request a dedicated AirTrack logistics account manager today.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <button
                onClick={onOpenShipModal}
                className="bg-white text-[#0048cd] hover:bg-[#f9f9ff] px-8 py-4 rounded-xl font-bold text-base transition-all shadow-lg hover:scale-[1.02]"
              >
                Create First Shipment
              </button>
              <button
                onClick={() => onSelectTab('company')}
                className="bg-white/15 hover:bg-white/25 text-white border border-white/30 px-8 py-4 rounded-xl font-bold text-base transition-all"
              >
                Talk to Sales
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
