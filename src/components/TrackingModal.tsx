import React, { useState } from 'react';

interface TrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTrackingId?: string;
  onSearch: (id: string) => void;
}

export const TrackingModal: React.FC<TrackingModalProps> = ({
  isOpen,
  onClose,
  initialTrackingId = '',
  onSearch
}) => {
  const [searchInput, setSearchInput] = useState(initialTrackingId);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearch(searchInput.trim());
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
      <div 
        className="bg-white dark:bg-[#141b2b] rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-2xl border border-white/20 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
        >
          <span class="material-symbols-outlined text-2xl">close</span>
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#0048cd]/10 flex items-center justify-center text-[#0048cd]">
            <span class="material-symbols-outlined text-2xl">travel_explore</span>
          </div>
          <div>
            <h3 className="text-xl font-bold font-display text-gray-900 dark:text-white">Track Parcel</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">Enter your AirTrack 10-digit or AT tracking ID</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              search
            </span>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="e.g. #AT-984210"
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-[#f1f3ff] dark:bg-[#293040] border-none text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0048cd] text-sm font-medium"
              autoFocus
            />
          </div>

          <div className="flex gap-2">
            {['#AT-984210', '#AT-984215', '#AT-984222'].map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => {
                  setSearchInput(sample);
                  onSearch(sample);
                }}
                className="text-xs px-3 py-1.5 rounded-lg bg-[#e9edff] dark:bg-[#293040] text-[#0048cd] dark:text-[#b5c4ff] hover:bg-[#0048cd]/10 transition-colors font-mono"
              >
                {sample}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-[#0048cd] hover:bg-[#0e5eff] text-white rounded-xl font-semibold text-base shadow-lg shadow-[#0048cd]/20 transition-all flex items-center justify-center gap-2 mt-4"
          >
            <span class="material-symbols-outlined text-lg">radar</span>
            Track Shipment Status
          </button>
        </form>
      </div>
    </div>
  );
};
