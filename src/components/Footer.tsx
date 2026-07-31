import React from 'react';
import { NavTab } from '../types';

interface FooterProps {
  onSelectTab: (tab: NavTab) => void;
  onOpenTrackModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab, onOpenTrackModal }) => {
  return (
    <footer className="w-full bg-[#f1f3ff] dark:bg-[#1a1c1c] rounded-t-3xl mt-16 border-t border-[#141b2b]/5">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-6 md:px-16 py-16 max-w-[1280px] mx-auto">
        {/* Brand info */}
        <div className="space-y-4">
          <div className="font-display text-2xl font-bold text-[#0048cd]">AirTrack</div>
          <p className="text-[#424656] dark:text-gray-400 text-sm leading-relaxed max-w-xs">
            Global leaders in logistics and supply chain excellence. Connecting continents with trust and precision since 1998.
          </p>
          <div className="flex gap-3">
            <button 
              onClick={() => alert('AirTrack Public Link Copied')}
              className="w-10 h-10 rounded-full bg-[#e1e8fd] dark:bg-gray-800 flex items-center justify-center text-[#0048cd] dark:text-white hover:bg-[#0048cd] hover:text-white transition-all shadow-sm"
              title="Share AirTrack"
            >
              <span class="material-symbols-outlined text-lg">share</span>
            </button>
            <button 
              onClick={() => onSelectTab('network')}
              className="w-10 h-10 rounded-full bg-[#e1e8fd] dark:bg-gray-800 flex items-center justify-center text-[#0048cd] dark:text-white hover:bg-[#0048cd] hover:text-white transition-all shadow-sm"
              title="Global Network Map"
            >
              <span class="material-symbols-outlined text-lg">public</span>
            </button>
          </div>
        </div>

        {/* Solutions Column */}
        <div className="space-y-4">
          <h5 className="font-bold text-[#141b2b] dark:text-white">Solutions</h5>
          <ul className="space-y-2.5 text-sm text-[#424656] dark:text-gray-400">
            <li>
              <button onClick={() => onSelectTab('services')} className="hover:text-[#0048cd] transition-colors">
                E-commerce Shipping
              </button>
            </li>
            <li>
              <button onClick={() => onSelectTab('services')} className="hover:text-[#0048cd] transition-colors">
                Freight Management
              </button>
            </li>
            <li>
              <button onClick={() => onSelectTab('company')} className="hover:text-[#0048cd] transition-colors">
                Customs Brokerage
              </button>
            </li>
            <li>
              <button onClick={() => onSelectTab('network')} className="hover:text-[#0048cd] transition-colors">
                Warehousing & Hubs
              </button>
            </li>
          </ul>
        </div>

        {/* Resources Column */}
        <div className="space-y-4">
          <h5 className="font-bold text-[#141b2b] dark:text-white">Resources</h5>
          <ul className="space-y-2.5 text-sm text-[#424656] dark:text-gray-400">
            <li>
              <button onClick={() => onSelectTab('company')} className="hover:text-[#0048cd] transition-colors">
                Global Compliance
              </button>
            </li>
            <li>
              <button onClick={() => onSelectTab('network')} className="hover:text-[#0048cd] transition-colors">
                Rate Calculator
              </button>
            </li>
            <li>
              <button onClick={onOpenTrackModal} className="hover:text-[#0048cd] transition-colors">
                Tracking API
              </button>
            </li>
            <li>
              <button onClick={() => onSelectTab('company')} className="hover:text-[#0048cd] transition-colors">
                Support Center
              </button>
            </li>
          </ul>
        </div>

        {/* Contact & Legal Column */}
        <div className="space-y-4">
          <h5 className="font-bold text-[#141b2b] dark:text-white">Contact & Legal</h5>
          <ul className="space-y-2.5 text-sm text-[#424656] dark:text-gray-400">
            <li className="flex items-center gap-2">
              <span class="material-symbols-outlined text-base text-[#0048cd]">mail</span>
              <span>global@airtrack.com</span>
            </li>
            <li className="flex items-center gap-2">
              <span class="material-symbols-outlined text-base text-[#0048cd]">call</span>
              <span>+1 (800) AIR-TRCK</span>
            </li>
            <li>
              <button onClick={() => onSelectTab('company')} className="hover:text-[#0048cd] transition-colors">
                Privacy Policy & Terms
              </button>
            </li>
            <li>
              <button onClick={() => onSelectTab('company')} className="hover:text-[#0048cd] transition-colors">
                Zurich HQ Office
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#141b2b]/5 py-8 text-center px-6">
        <p className="text-[#424656] text-xs font-medium">
          © {new Date().getFullYear()} AirTrack Courier & Cargo. Delivering Trust Across the World.
        </p>
      </div>
    </footer>
  );
};
