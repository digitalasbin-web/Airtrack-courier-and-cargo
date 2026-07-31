import React from 'react';
import { Shipment } from '../types';

interface ShipmentDetailsDrawerProps {
  shipment: Shipment | null;
  onClose: () => void;
}

export const ShipmentDetailsDrawer: React.FC<ShipmentDetailsDrawerProps> = ({
  shipment,
  onClose
}) => {
  if (!shipment) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm animate-in fade-in">
      <div 
        className="bg-white dark:bg-[#141b2b] w-full max-w-md h-full shadow-2xl p-6 md:p-8 overflow-y-auto space-y-6 relative border-l border-white/20"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
          <div>
            <span className="text-xs font-bold text-[#0048cd] font-mono">{shipment.trackingId}</span>
            <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white">
              Shipment Details
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 hover:text-gray-900 dark:hover:text-white"
          >
            <span class="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Route Summary Card */}
        <div className="p-4 rounded-2xl bg-[#f1f3ff] dark:bg-[#1f2636] space-y-3">
          <div className="flex justify-between items-center text-xs font-semibold text-gray-500">
            <span>{shipment.serviceType}</span>
            <span className="font-bold text-[#0048cd]">{shipment.status}</span>
          </div>

          <div className="flex items-center justify-between font-display font-extrabold text-lg text-gray-900 dark:text-white">
            <span>{shipment.origin}</span>
            <span class="material-symbols-outlined text-[#0048cd]">east</span>
            <span>{shipment.destination}</span>
          </div>

          <div className="flex justify-between text-xs text-gray-600 dark:text-gray-300 pt-2 border-t border-gray-200 dark:border-gray-700">
            <span>Est. Delivery: <strong>{shipment.estimatedDelivery}</strong></span>
            <span>Weight: <strong>{shipment.weight}</strong></span>
          </div>
        </div>

        {/* Party Info */}
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
            <span className="text-gray-400 font-bold block mb-1">SENDER</span>
            <div className="font-bold text-gray-800 dark:text-gray-200">{shipment.sender}</div>
            <div className="text-gray-500 text-[11px]">{shipment.origin}</div>
          </div>
          <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
            <span className="text-gray-400 font-bold block mb-1">RECIPIENT</span>
            <div className="font-bold text-gray-800 dark:text-gray-200">{shipment.recipient}</div>
            <div className="text-gray-500 text-[11px]">{shipment.destination}</div>
          </div>
        </div>

        {/* Live Tracking Event Timeline */}
        <div className="space-y-4">
          <h4 className="font-display font-bold text-base text-gray-900 dark:text-white flex items-center gap-2">
            <span class="material-symbols-outlined text-[#0048cd] text-xl">route</span>
            <span>Tracking History & Milestones</span>
          </h4>

          <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-200 dark:before:bg-gray-800">
            {shipment.events.map((evt, idx) => (
              <div key={idx} className="relative space-y-1">
                {/* Node icon */}
                <span className={`absolute -left-[23px] top-1 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-[#141b2b] ${
                  evt.completed ? 'bg-[#0048cd]' : 'bg-gray-300 dark:bg-gray-700'
                }`} />

                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-gray-900 dark:text-white">{evt.location}</span>
                  <span className="text-gray-400 text-[10px]">{evt.time}</span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400">{evt.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Action button */}
        <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
          <button 
            onClick={() => {
              alert(`Waybill & Customs manifest PDF for ${shipment.trackingId} downloaded.`);
            }}
            className="w-full py-3 bg-[#0048cd] hover:bg-[#0e5eff] text-white rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
          >
            <span class="material-symbols-outlined text-base">download</span>
            <span>Download Official AirTrack Manifest</span>
          </button>
        </div>
      </div>
    </div>
  );
};
