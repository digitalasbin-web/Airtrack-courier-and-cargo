import React, { useState } from 'react';
import { NavTab } from '../types';

interface NavbarProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenTrackModal: () => void;
  onOpenShipModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  onOpenTrackModal,
  onOpenShipModal
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-[#f9f9ff]/80 backdrop-blur-[20px] border-b border-[#141b2b]/10 shadow-[0px_20px_40px_rgba(0,0,0,0.04)] transition-all">
      <nav className="flex justify-between items-center px-4 md:px-16 py-4 max-w-[1280px] mx-auto">
        {/* Brand Logo */}
        <button 
          onClick={() => onSelectTab('services')}
          className="flex items-center gap-2 group text-left"
        >
          <span className="font-display text-2xl md:text-3xl font-extrabold text-[#0048cd] tracking-tight group-hover:opacity-90 transition-opacity">
            AirTrack
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => onSelectTab('services')}
            className={`font-medium text-base transition-all pb-1 ${
              currentTab === 'services'
                ? 'text-[#0048cd] font-bold border-b-2 border-[#0048cd]'
                : 'text-[#424656] hover:text-[#0048cd]'
            }`}
          >
            Services
          </button>
          
          <button
            onClick={() => onSelectTab('solutions')}
            className={`font-medium text-base transition-all pb-1 ${
              currentTab === 'solutions'
                ? 'text-[#0048cd] font-bold border-b-2 border-[#0048cd]'
                : 'text-[#424656] hover:text-[#0048cd]'
            }`}
          >
            Solutions
          </button>

          <button
            onClick={() => onSelectTab('network')}
            className={`font-medium text-base transition-all pb-1 ${
              currentTab === 'network'
                ? 'text-[#0048cd] font-bold border-b-2 border-[#0048cd]'
                : 'text-[#424656] hover:text-[#0048cd]'
            }`}
          >
            Global Network
          </button>

          <button
            onClick={onOpenTrackModal}
            className="font-medium text-base text-[#424656] hover:text-[#0048cd] transition-all flex items-center gap-1"
          >
            <span class="material-symbols-outlined text-lg text-[#0048cd]">search</span>
            Track
          </button>

          <button
            onClick={() => onSelectTab('company')}
            className={`font-medium text-base transition-all pb-1 ${
              currentTab === 'company'
                ? 'text-[#0048cd] font-bold border-b-2 border-[#0048cd]'
                : 'text-[#424656] hover:text-[#0048cd]'
            }`}
          >
            Company
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onSelectTab('dashboard')}
            className={`px-4 py-2 rounded-full font-semibold text-sm transition-all flex items-center gap-1.5 ${
              currentTab === 'dashboard'
                ? 'bg-[#0048cd]/10 text-[#0048cd]'
                : 'text-[#424656] hover:text-[#0048cd] hover:bg-[#0048cd]/5'
            }`}
          >
            <span class="material-symbols-outlined text-lg">dashboard</span>
            <span className="hidden sm:inline">Portal / Login</span>
          </button>

          <button
            onClick={onOpenShipModal}
            className="bg-[#0048cd] text-white px-5 md:px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-[#0e5eff] transition-all shadow-lg shadow-[#0048cd]/20 flex items-center gap-1.5 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span class="material-symbols-outlined text-lg">flight_takeoff</span>
            <span>Ship Now</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-gray-900 focus:outline-none"
          >
            <span class="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-gray-200 px-6 py-4 space-y-3 animate-in slide-in-from-top-2">
          <button
            onClick={() => { onSelectTab('services'); setMobileMenuOpen(false); }}
            className="block w-full text-left py-2 font-semibold text-gray-800 hover:text-[#0048cd]"
          >
            Services
          </button>
          <button
            onClick={() => { onSelectTab('solutions'); setMobileMenuOpen(false); }}
            className="block w-full text-left py-2 font-semibold text-gray-800 hover:text-[#0048cd]"
          >
            Solutions
          </button>
          <button
            onClick={() => { onSelectTab('network'); setMobileMenuOpen(false); }}
            className="block w-full text-left py-2 font-semibold text-gray-800 hover:text-[#0048cd]"
          >
            Global Network & Rate Engine
          </button>
          <button
            onClick={() => { onOpenTrackModal(); setMobileMenuOpen(false); }}
            className="block w-full text-left py-2 font-semibold text-[#0048cd]"
          >
            Track Parcel Status
          </button>
          <button
            onClick={() => { onSelectTab('company'); setMobileMenuOpen(false); }}
            className="block w-full text-left py-2 font-semibold text-gray-800 hover:text-[#0048cd]"
          >
            Company & Contact
          </button>
          <button
            onClick={() => { onSelectTab('dashboard'); setMobileMenuOpen(false); }}
            className="block w-full text-left py-2 font-semibold text-[#0048cd]"
          >
            Customer Dashboard
          </button>
        </div>
      )}
    </header>
  );
};
