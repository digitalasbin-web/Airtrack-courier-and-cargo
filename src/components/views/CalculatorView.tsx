import React, { useState } from 'react';
import { IMAGES, GLOBAL_HUBS, TOP_SHIPPING_LANES } from '../../data/mockData';
import { ShaderCanvas } from '../ShaderCanvas';
import { ShippingQuote, HubLocation } from '../../types';

interface CalculatorViewProps {
  onOpenShipModal: () => void;
}

export const CalculatorView: React.FC<CalculatorViewProps> = ({ onOpenShipModal }) => {
  const [origin, setOrigin] = useState('Zurich (ZRH)');
  const [destination, setDestination] = useState('New York (JFK)');
  const [weightKg, setWeightKg] = useState<number>(10);
  const [lengthCm, setLengthCm] = useState<number>(30);
  const [widthCm, setWidthCm] = useState<number>(20);
  const [heightCm, setHeightCm] = useState<number>(15);

  const [activeHub, setActiveHub] = useState<HubLocation>(GLOBAL_HUBS[0]);
  const [calculatedQuote, setCalculatedQuote] = useState<ShippingQuote | null>(null);

  const handleCalculateQuote = (e: React.FormEvent) => {
    e.preventDefault();
    // Calculate volumetric vs real weight
    const volWeight = (lengthCm * widthCm * heightCm) / 5000;
    const chargeableWeight = Math.max(weightKg, volWeight);

    const basePrice = 45;
    const stdPrice = Math.round(basePrice + chargeableWeight * 8.5);
    const expPrice = Math.round(basePrice * 1.6 + chargeableWeight * 14.2);

    setCalculatedQuote({
      origin,
      destination,
      weightKg,
      lengthCm,
      widthCm,
      heightCm,
      standardPrice: stdPrice,
      standardDays: '3-4 Business Days',
      expressPrice: expPrice,
      expressDays: '24-48 Hours Priority'
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 md:px-12 bg-[#f9f9ff]">
      <div className="max-w-[1280px] mx-auto space-y-16">
        
        {/* Hero Section */}
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0048cd]/10 text-[#0048cd] font-semibold text-xs uppercase tracking-widest border border-[#0048cd]/20">
            <span class="material-symbols-outlined text-base">calculate</span>
            <span>Instant Rate Engine & Hub Network</span>
          </div>

          <h1 className="font-display text-4xl md:text-6xl font-extrabold text-[#141b2b] leading-tight">
            Precision Logistics, <span className="gradient-text">Without Guesswork.</span>
          </h1>

          <p className="text-[#424656] text-base md:text-lg leading-relaxed">
            Calculate instant dimensional air freight quotes across 220+ countries and monitor global corridor node capacity in real-time.
          </p>

          {/* Customer Avatar Stack */}
          <div className="flex items-center justify-center gap-3 pt-2">
            <div className="flex -space-x-2">
              {IMAGES.customers.map((imgUrl, i) => (
                <img
                  key={i}
                  src={imgUrl}
                  alt={`Enterprise Partner ${i + 1}`}
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
            <p className="text-xs font-semibold text-gray-600">
              Trusted by <span className="text-[#0048cd] font-bold">12,000+</span> enterprise trade leaders
            </p>
          </div>
        </div>

        {/* Glass-Panel Shipping Rate Calculator */}
        <div className="bg-white dark:bg-[#141b2b] rounded-3xl p-6 md:p-10 border border-[#141b2b]/5 shadow-xl space-y-8">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0048cd]/10 text-[#0048cd] flex items-center justify-center">
                <span class="material-symbols-outlined text-xl">scale</span>
              </div>
              <h3 className="font-display font-bold text-xl text-[#141b2b] dark:text-white">
                Global Air Freight Calculator
              </h3>
            </div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
              Live Rates Active
            </span>
          </div>

          <form onSubmit={handleCalculateQuote} className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                Origin Country / Hub
              </label>
              <select
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-[#f1f3ff] dark:bg-[#293040] border-none text-gray-900 dark:text-white text-sm font-semibold focus:ring-2 focus:ring-[#0048cd]"
              >
                <option>Zurich (ZRH)</option>
                <option>New York (JFK)</option>
                <option>London (LHR)</option>
                <option>Dubai (DXB)</option>
                <option>Singapore (SIN)</option>
                <option>Tokyo (NRT)</option>
                <option>Frankfurt (FRA)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                Destination Country
              </label>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-[#f1f3ff] dark:bg-[#293040] border-none text-gray-900 dark:text-white text-sm font-semibold focus:ring-2 focus:ring-[#0048cd]"
              >
                <option>New York (JFK)</option>
                <option>Zurich (ZRH)</option>
                <option>London (LHR)</option>
                <option>Dubai (DXB)</option>
                <option>Singapore (SIN)</option>
                <option>Tokyo (NRT)</option>
                <option>Sydney (SYD)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                Actual Weight (KG)
              </label>
              <input
                type="number"
                min="0.5"
                step="0.5"
                value={weightKg}
                onChange={(e) => setWeightKg(parseFloat(e.target.value) || 1)}
                className="w-full px-4 py-3.5 rounded-xl bg-[#f1f3ff] dark:bg-[#293040] border-none text-gray-900 dark:text-white text-sm font-semibold focus:ring-2 focus:ring-[#0048cd]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                Dimensions (L x W x H CM)
              </label>
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="number"
                  value={lengthCm}
                  onChange={(e) => setLengthCm(parseInt(e.target.value) || 10)}
                  placeholder="L"
                  className="w-full px-2 py-3.5 rounded-xl bg-[#f1f3ff] dark:bg-[#293040] text-center text-xs font-semibold"
                />
                <input
                  type="number"
                  value={widthCm}
                  onChange={(e) => setWidthCm(parseInt(e.target.value) || 10)}
                  placeholder="W"
                  className="w-full px-2 py-3.5 rounded-xl bg-[#f1f3ff] dark:bg-[#293040] text-center text-xs font-semibold"
                />
                <input
                  type="number"
                  value={heightCm}
                  onChange={(e) => setHeightCm(parseInt(e.target.value) || 10)}
                  placeholder="H"
                  className="w-full px-2 py-3.5 rounded-xl bg-[#f1f3ff] dark:bg-[#293040] text-center text-xs font-semibold"
                />
              </div>
            </div>

            <div className="md:col-span-4 pt-2">
              <button
                type="submit"
                className="w-full py-4 bg-[#0048cd] hover:bg-[#0e5eff] text-white rounded-2xl font-bold text-base shadow-lg shadow-[#0048cd]/20 transition-all flex items-center justify-center gap-2"
              >
                <span>Get Instant Quote</span>
                <span class="material-symbols-outlined text-xl">east</span>
              </button>
            </div>
          </form>

          {/* Calculated Quote Output Card */}
          {calculatedQuote && (
            <div className="p-6 rounded-2xl bg-[#f1f3ff] dark:bg-[#1f2636] border border-[#0048cd]/20 animate-in fade-in space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-700 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase text-[#0048cd]">Guaranteed Rate Calculation</span>
                  <h4 className="font-display font-bold text-lg text-gray-900 dark:text-white">
                    {calculatedQuote.origin} → {calculatedQuote.destination} ({calculatedQuote.weightKg} kg)
                  </h4>
                </div>
                <div className="text-xs text-gray-500">
                  Volumetric Weight: {((lengthCm * widthCm * heightCm) / 5000).toFixed(1)} kg
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Standard Option */}
                <div className="bg-white dark:bg-[#141b2b] p-5 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-sm text-gray-800 dark:text-gray-200">Standard Express</span>
                    <span className="text-2xl font-extrabold text-[#0048cd]">${calculatedQuote.standardPrice}</span>
                  </div>
                  <p className="text-xs text-gray-500">{calculatedQuote.standardDays} • Eco Air Corridor</p>
                  <button 
                    onClick={onOpenShipModal}
                    className="w-full py-2.5 rounded-xl bg-[#f1f3ff] text-[#0048cd] font-bold text-xs hover:bg-[#0048cd] hover:text-white transition-all"
                  >
                    Select Standard
                  </button>
                </div>

                {/* Priority Option */}
                <div className="bg-gradient-to-br from-[#0048cd] to-[#0e5eff] p-5 rounded-2xl text-white space-y-3 shadow-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-sm">Priority Jet Charter</span>
                    <span className="text-2xl font-extrabold">${calculatedQuote.expressPrice}</span>
                  </div>
                  <p className="text-xs text-white/80">{calculatedQuote.expressDays} • First Class Hold</p>
                  <button 
                    onClick={onOpenShipModal}
                    className="w-full py-2.5 rounded-xl bg-white text-[#0048cd] font-bold text-xs hover:bg-gray-100 transition-all"
                  >
                    Book Priority Now
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Global Nervous System Section */}
        <div className="relative rounded-3xl overflow-hidden bg-[#141b2b] text-white p-8 md:p-12 space-y-8 shadow-2xl">
          <ShaderCanvas className="absolute inset-0 w-full h-full pointer-events-none opacity-30 z-0" isDarkTheme={true} />

          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-6">
            <div>
              <span className="text-[#40c2fd] font-bold text-xs uppercase tracking-widest block mb-2">LIVE GLOBAL NETWORK</span>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold">
                Our Global Nervous System
              </h2>
            </div>
            <p className="text-gray-400 text-sm max-w-md mt-4 md:mt-0">
              4 major international gateway hubs processing real-time telemetry across North America, Europe, Middle East & Asia Pacific.
            </p>
          </div>

          {/* Interactive World Map Preview */}
          <div className="relative z-10 h-[380px] rounded-2xl overflow-hidden bg-slate-900 border border-white/10 relative flex items-center justify-center">
            <img 
              src={IMAGES.mapBg} 
              alt="Global Map" 
              className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-luminosity"
            />

            {/* Glowing Interactive Hub Markers */}
            {GLOBAL_HUBS.map((hub) => (
              <button
                key={hub.id}
                onClick={() => setActiveHub(hub)}
                style={{ top: hub.topPercent, left: hub.leftPercent }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 group transition-all ${
                  activeHub.id === hub.id ? 'z-30 scale-125' : 'z-20 hover:scale-110'
                }`}
              >
                <div className="relative">
                  <span className={`block w-4 h-4 rounded-full ${
                    activeHub.id === hub.id ? 'bg-[#40c2fd] ring-4 ring-[#40c2fd]/30' : 'bg-white'
                  }`} />
                  <span className="absolute inset-0 rounded-full bg-[#40c2fd] animate-ping opacity-75" />
                  
                  {/* Tooltip */}
                  <div className={`absolute left-1/2 -translate-x-1/2 bottom-6 px-3 py-1.5 rounded-lg bg-black/90 text-white text-[11px] font-bold whitespace-nowrap border border-white/20 transition-opacity ${
                    activeHub.id === hub.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}>
                    {hub.name} ({hub.code})
                  </div>
                </div>
              </button>
            ))}

            {/* Hub Detail Panel */}
            <div className="absolute bottom-4 left-4 right-4 md:right-auto md:w-80 bg-black/80 backdrop-blur-md p-4 rounded-xl border border-white/15 text-xs space-y-2 z-30">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#40c2fd] font-display text-sm">
                  {activeHub.name} ({activeHub.code})
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold text-[10px]">
                  {activeHub.status}
                </span>
              </div>
              <p className="text-gray-300">
                Location: {activeHub.city}, {activeHub.country}
              </p>
              <div className="flex justify-between text-gray-400 font-mono text-[11px]">
                <span>Corridor Capacity:</span>
                <span className="text-white font-bold">{activeHub.capacity}</span>
              </div>
            </div>
          </div>

          {/* Flags & Hub stats row */}
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10">
            {Object.entries(IMAGES.flags).map(([countryName, flagUrl]) => (
              <div key={countryName} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                <img src={flagUrl} alt={countryName} className="w-8 h-5 object-cover rounded shadow" />
                <div>
                  <div className="font-bold text-xs">{countryName} Hub</div>
                  <div className="text-[10px] text-gray-400">Direct Runway Access</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Shipping Lanes Capacity */}
        <div className="space-y-6">
          <h3 className="font-display text-2xl font-extrabold text-[#141b2b]">
            High-Frequency Shipping Corridors
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TOP_SHIPPING_LANES.map((lane) => (
              <div key={lane.id} className="bg-white dark:bg-[#141b2b] rounded-3xl p-6 border border-[#141b2b]/5 shadow-md space-y-4">
                <div className="flex items-center justify-between text-xs text-gray-500 font-bold">
                  <span>{lane.title}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#0048cd]/10 text-[#0048cd]">
                    {lane.capacityLabel}
                  </span>
                </div>

                <div className="flex items-center justify-between font-display font-extrabold text-2xl text-[#141b2b] dark:text-white">
                  <span>{lane.fromCode}</span>
                  <span class="material-symbols-outlined text-[#0048cd] text-xl">flight_takeoff</span>
                  <span>{lane.toCode}</span>
                </div>

                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                  <div 
                    className="bg-[#0048cd] h-full rounded-full transition-all duration-1000"
                    style={{ width: `${lane.capacityPercent}%` }}
                  />
                </div>

                <div className="flex justify-between text-xs text-gray-500">
                  <span>Transit: {lane.transitTime}</span>
                  <span>Schedule: {lane.frequency}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
