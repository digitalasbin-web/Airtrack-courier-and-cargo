import React, { useState } from 'react';
import { Shipment } from '../types';

interface NewShipmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddShipment: (shipment: Shipment) => void;
}

export const NewShipmentModal: React.FC<NewShipmentModalProps> = ({
  isOpen,
  onClose,
  onAddShipment
}) => {
  const [serviceType, setServiceType] = useState('Standard Air Freight');
  const [origin, setOrigin] = useState('Zurich, CH');
  const [destination, setDestination] = useState('New York, USA');
  const [weight, setWeight] = useState('5.0 kg');
  const [sender, setSender] = useState('AeroTech SA');
  const [recipient, setRecipient] = useState('Global Logistics Corp');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    const newTrackingId = `#AT-${randomNum}`;

    const newShipment: Shipment = {
      id: Date.now().toString(),
      trackingId: newTrackingId,
      serviceType,
      origin,
      destination,
      estimatedDelivery: 'Oct 30, 2026',
      status: 'Pending',
      weight,
      sender,
      recipient,
      events: [
        {
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          location: origin,
          description: 'Shipment booking created & label generated',
          completed: true
        }
      ]
    };

    onAddShipment(newShipment);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
      <div 
        className="bg-white dark:bg-[#141b2b] rounded-3xl p-6 md:p-8 w-full max-w-xl shadow-2xl border border-white/20 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
        >
          <span class="material-symbols-outlined text-2xl">close</span>
        </button>

        {isSuccess ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto text-3xl">
              <span class="material-symbols-outlined">check_circle</span>
            </div>
            <h3 className="text-2xl font-bold font-display text-gray-900 dark:text-white">Shipment Booked!</h3>
            <p className="text-sm text-gray-500">Your dispatch request has been submitted to AirTrack priority queue.</p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#0048cd]/10 flex items-center justify-center text-[#0048cd]">
                <span class="material-symbols-outlined text-2xl">add_box</span>
              </div>
              <div>
                <h3 className="text-xl font-bold font-display text-gray-900 dark:text-white">Create New Shipment</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Book global priority transport in minutes</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">SERVICE TYPE</label>
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#f1f3ff] dark:bg-[#293040] border-none text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0048cd] text-sm"
                  >
                    <option>Standard Air Freight</option>
                    <option>Express Global</option>
                    <option>Local Cargo</option>
                    <option>Secure Transport</option>
                    <option>Intl Courier</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">WEIGHT</label>
                  <input
                    type="text"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    required
                    placeholder="e.g. 10.5 kg"
                    className="w-full px-4 py-3 rounded-xl bg-[#f1f3ff] dark:bg-[#293040] border-none text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0048cd] text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">ORIGIN CITY / HUB</label>
                  <input
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    required
                    placeholder="e.g. Zurich, CH"
                    className="w-full px-4 py-3 rounded-xl bg-[#f1f3ff] dark:bg-[#293040] border-none text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0048cd] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">DESTINATION CITY</label>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    required
                    placeholder="e.g. London, UK"
                    className="w-full px-4 py-3 rounded-xl bg-[#f1f3ff] dark:bg-[#293040] border-none text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0048cd] text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">SENDER NAME / COMPANY</label>
                  <input
                    type="text"
                    value={sender}
                    onChange={(e) => setSender(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[#f1f3ff] dark:bg-[#293040] border-none text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0048cd] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">RECIPIENT NAME</label>
                  <input
                    type="text"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[#f1f3ff] dark:bg-[#293040] border-none text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0048cd] text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#0048cd] hover:bg-[#0e5eff] text-white rounded-xl font-bold text-base shadow-lg shadow-[#0048cd]/20 transition-all flex items-center justify-center gap-2 mt-6"
              >
                <span class="material-symbols-outlined text-xl">send</span>
                Confirm & Dispatch Shipment
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
