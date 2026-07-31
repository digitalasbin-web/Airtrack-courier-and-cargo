import React, { useState } from 'react';
import { Shipment, DashboardSubTab } from '../../types';
import { IMAGES } from '../../data/mockData';

interface DashboardViewProps {
  shipments: Shipment[];
  onOpenShipmentModal: () => void;
  onOpenTrackingModal: (trackingId?: string) => void;
  onSelectShipment: (shipment: Shipment) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  shipments,
  onOpenShipmentModal,
  onOpenTrackingModal,
  onSelectShipment
}) => {
  const [activeSubTab, setActiveSubTab] = useState<DashboardSubTab>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [notificationOpen, setNotificationOpen] = useState(false);

  // Filter shipments
  const filteredShipments = shipments.filter(s => {
    const matchesSearch = 
      s.trackingId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.serviceType.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: Shipment['status']) => {
    switch (status) {
      case 'In Transit':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
            In Transit
          </span>
        );
      case 'Delivered':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            Delivered
          </span>
        );
      case 'Customs Hold':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
            Customs Hold
          </span>
        );
      case 'Pending':
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-500" />
            Pending
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#f9f9ff] text-[#141b2b] pt-20 pb-12 px-4 md:px-12">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Sidebar */}
        <aside className="lg:col-span-3 bg-white dark:bg-[#141b2b] rounded-3xl p-6 border border-[#141b2b]/5 shadow-sm flex flex-col justify-between h-fit space-y-8">
          <div>
            {/* User Profile Header */}
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#f1f3ff] dark:bg-[#293040] mb-6">
              <img 
                src={IMAGES.userAvatar} 
                alt="Alex Henderson" 
                className="w-12 h-12 rounded-xl object-cover border border-[#0048cd]/20"
              />
              <div className="overflow-hidden">
                <h4 className="font-display font-bold text-sm text-[#141b2b] dark:text-white truncate">
                  Alex Henderson
                </h4>
                <p className="text-xs text-[#0048cd] font-semibold truncate">Enterprise Logistics</p>
              </div>
            </div>

            {/* Sub Nav links */}
            <nav className="space-y-1.5">
              <button
                onClick={() => setActiveSubTab('dashboard')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                  activeSubTab === 'dashboard'
                    ? 'bg-[#0048cd] text-white shadow-md shadow-[#0048cd]/20'
                    : 'text-[#424656] dark:text-gray-400 hover:bg-[#f1f3ff] dark:hover:bg-[#293040]'
                }`}
              >
                <span class="material-symbols-outlined text-xl">dashboard</span>
                <span>Dashboard Overview</span>
              </button>

              <button
                onClick={() => setActiveSubTab('history')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                  activeSubTab === 'history'
                    ? 'bg-[#0048cd] text-white shadow-md shadow-[#0048cd]/20'
                    : 'text-[#424656] dark:text-gray-400 hover:bg-[#f1f3ff] dark:hover:bg-[#293040]'
                }`}
              >
                <span class="material-symbols-outlined text-xl">history</span>
                <span>Shipment History</span>
              </button>

              <button
                onClick={() => onOpenTrackingModal()}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                  activeSubTab === 'tracking'
                    ? 'bg-[#0048cd] text-white shadow-md shadow-[#0048cd]/20'
                    : 'text-[#424656] dark:text-gray-400 hover:bg-[#f1f3ff] dark:hover:bg-[#293040]'
                }`}
              >
                <span class="material-symbols-outlined text-xl">travel_explore</span>
                <span>Live GPS Tracking</span>
              </button>

              <button
                onClick={() => setActiveSubTab('payments')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                  activeSubTab === 'payments'
                    ? 'bg-[#0048cd] text-white shadow-md shadow-[#0048cd]/20'
                    : 'text-[#424656] dark:text-gray-400 hover:bg-[#f1f3ff] dark:hover:bg-[#293040]'
                }`}
              >
                <span class="material-symbols-outlined text-xl">payments</span>
                <span>Billing & Invoices</span>
              </button>

              <button
                onClick={() => setActiveSubTab('support')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                  activeSubTab === 'support'
                    ? 'bg-[#0048cd] text-white shadow-md shadow-[#0048cd]/20'
                    : 'text-[#424656] dark:text-gray-400 hover:bg-[#f1f3ff] dark:hover:bg-[#293040]'
                }`}
              >
                <span class="material-symbols-outlined text-xl">support_agent</span>
                <span>Priority 24/7 Support</span>
              </button>
            </nav>
          </div>

          {/* Pro Plan Card */}
          <div className="bg-gradient-to-br from-[#0048cd] to-[#0e5eff] rounded-2xl p-5 text-white space-y-3 relative overflow-hidden">
            <span class="material-symbols-outlined absolute right-2 bottom-2 text-white/10 text-7xl pointer-events-none">
              verified
            </span>
            <div className="inline-flex px-2.5 py-0.5 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider">
              Pro Tier
            </div>
            <h5 className="font-display font-bold text-base">Enterprise Custom API</h5>
            <p className="text-white/80 text-xs leading-relaxed">
              Automate multi-carrier manifest generation & webhook tracking directly in your ERP.
            </p>
            <button 
              onClick={() => alert('AirTrack Pro Tier Activated for Alex Henderson!')}
              className="w-full py-2 bg-white text-[#0048cd] hover:bg-gray-100 rounded-xl font-bold text-xs transition-colors"
            >
              Upgrade API Keys
            </button>
          </div>
        </aside>

        {/* Main Workspace */}
        <main className="lg:col-span-9 space-y-6">
          
          {/* Top Actions Header */}
          <div className="bg-white dark:bg-[#141b2b] rounded-3xl p-6 border border-[#141b2b]/5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#141b2b] dark:text-white">
                Welcome back, Alex
              </h2>
              <p className="text-xs text-[#424656] dark:text-gray-400 mt-0.5">
                Here is your global dispatch status update for today.
              </p>
            </div>

            <div className="flex items-center gap-3">
              {/* Notification toggle */}
              <div className="relative">
                <button
                  onClick={() => setNotificationOpen(!notificationOpen)}
                  className="w-11 h-11 rounded-2xl bg-[#f1f3ff] dark:bg-[#293040] text-gray-700 dark:text-white flex items-center justify-center hover:bg-[#0048cd]/10 hover:text-[#0048cd] transition-all relative"
                >
                  <span class="material-symbols-outlined text-xl">notifications</span>
                  <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-red-500 animate-ping" />
                </button>

                {notificationOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-[#1f2636] rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 p-4 z-50 text-xs space-y-3">
                    <h5 className="font-bold text-gray-900 dark:text-white flex justify-between items-center">
                      <span>Notifications</span>
                      <span className="text-[10px] bg-[#0048cd]/10 text-[#0048cd] px-2 py-0.5 rounded-full font-semibold">2 New</span>
                    </h5>
                    <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200">
                      <strong>#AT-984210</strong> cleared customs at New York JFK.
                    </div>
                    <div className="p-2 rounded-xl bg-green-50 dark:bg-green-950/40 text-green-900 dark:text-green-200">
                      Invoice #INV-8832 payment received successfully.
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => onOpenTrackingModal()}
                className="px-4 py-2.5 rounded-2xl bg-[#f1f3ff] dark:bg-[#293040] text-[#0048cd] dark:text-[#b5c4ff] hover:bg-[#0048cd]/10 font-semibold text-sm transition-all flex items-center gap-1.5"
              >
                <span class="material-symbols-outlined text-lg">search</span>
                <span>Track Parcel</span>
              </button>

              <button
                onClick={onOpenShipmentModal}
                className="px-5 py-2.5 rounded-2xl bg-[#0048cd] hover:bg-[#0e5eff] text-white font-bold text-sm shadow-md shadow-[#0048cd]/20 transition-all flex items-center gap-1.5"
              >
                <span class="material-symbols-outlined text-lg">add</span>
                <span>New Shipment</span>
              </button>
            </div>
          </div>

          {/* Bento Summary Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-[#141b2b] rounded-3xl p-6 border border-[#141b2b]/5 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
                <span>Active Shipments</span>
                <span className="w-8 h-8 rounded-xl bg-blue-50 text-[#0048cd] flex items-center justify-center font-bold">
                  <span class="material-symbols-outlined text-base">flight</span>
                </span>
              </div>
              <div className="font-display text-3xl font-extrabold text-[#141b2b] dark:text-white">
                {shipments.length} <span className="text-xs font-semibold text-emerald-600">+2 today</span>
              </div>
              <p className="text-xs text-gray-400">All routes operating at 99.8% precision</p>
            </div>

            <div className="bg-white dark:bg-[#141b2b] rounded-3xl p-6 border border-[#141b2b]/5 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
                <span>Unpaid Invoices</span>
                <span className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                  <span class="material-symbols-outlined text-base">receipt_long</span>
                </span>
              </div>
              <div className="font-display text-3xl font-extrabold text-[#141b2b] dark:text-white">
                $2,480 <span className="text-xs font-semibold text-amber-600">3 Pending</span>
              </div>
              <p className="text-xs text-gray-400">Autopay scheduled for Oct 31, 2026</p>
            </div>

            <div className="bg-white dark:bg-[#141b2b] rounded-3xl p-6 border border-[#141b2b]/5 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
                <span>Reward Points</span>
                <span className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                  <span class="material-symbols-outlined text-base">military_tech</span>
                </span>
              </div>
              <div className="font-display text-3xl font-extrabold text-[#141b2b] dark:text-white">
                12,450 <span className="text-xs font-semibold text-purple-600">Tier: Gold</span>
              </div>
              <p className="text-xs text-gray-400">5% discount unlocked for all European routes</p>
            </div>
          </div>

          {/* SubTab Views or Default Table */}
          {activeSubTab === 'payments' ? (
            <div className="bg-white dark:bg-[#141b2b] rounded-3xl p-8 border border-[#141b2b]/5 shadow-sm space-y-6">
              <h3 className="font-display text-xl font-bold">Billing & Payment Invoices</h3>
              <div className="space-y-4">
                {[
                  { id: 'INV-8832', date: 'Oct 24, 2026', amount: '$1,240.00', status: 'Paid' },
                  { id: 'INV-8830', date: 'Oct 18, 2026', amount: '$850.00', status: 'Pending' },
                  { id: 'INV-8812', date: 'Oct 10, 2026', amount: '$390.00', status: 'Pending' }
                ].map(inv => (
                  <div key={inv.id} className="flex items-center justify-between p-4 rounded-2xl bg-[#f9f9ff] dark:bg-[#1f2636]">
                    <div>
                      <div className="font-bold text-sm">{inv.id}</div>
                      <div className="text-xs text-gray-500">{inv.date} • Air Freight Manifest</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-sm">{inv.amount}</div>
                      <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${inv.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                        {inv.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : activeSubTab === 'support' ? (
            <div className="bg-white dark:bg-[#141b2b] rounded-3xl p-8 border border-[#141b2b]/5 shadow-sm space-y-6">
              <h3 className="font-display text-xl font-bold">24/7 AirTrack Priority Desk</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Connect directly with your Zurich dispatch account manager or open a high-priority ticket.
              </p>
              <div className="p-4 rounded-2xl bg-[#0048cd]/10 text-[#0048cd] font-semibold text-sm flex items-center justify-between">
                <span>Live Priority Line: +1 (800) AIR-TRCK (Ext 401)</span>
                <button onClick={() => alert('Calling AirTrack Priority Dispatch Desk...')} className="px-4 py-2 bg-[#0048cd] text-white rounded-xl text-xs font-bold">
                  Call Now
                </button>
              </div>
            </div>
          ) : (
            /* Shipment History Table */
            <div className="bg-white dark:bg-[#141b2b] rounded-3xl p-6 border border-[#141b2b]/5 shadow-sm space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h3 className="font-display text-lg font-extrabold text-[#141b2b] dark:text-white">
                  Detailed Shipment History
                </h3>

                {/* Filters */}
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <div className="relative w-full sm:w-64">
                    <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
                      search
                    </span>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search ID, origin, destination..."
                      className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#f1f3ff] dark:bg-[#293040] text-xs font-medium border-none outline-none focus:ring-2 focus:ring-[#0048cd]"
                    />
                  </div>

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#f1f3ff] dark:bg-[#293040] text-xs font-semibold border-none outline-none text-gray-700 dark:text-gray-300"
                  >
                    <option value="All">All Statuses</option>
                    <option value="In Transit">In Transit</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Pending">Pending</option>
                    <option value="Customs Hold">Customs Hold</option>
                  </select>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#f1f3ff] dark:bg-[#293040] text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider rounded-xl">
                    <tr>
                      <th className="p-4 rounded-l-xl">Tracking ID</th>
                      <th className="p-4">Service</th>
                      <th className="p-4">Route</th>
                      <th className="p-4">Est. Delivery</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 rounded-r-xl text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {filteredShipments.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-gray-500">
                          No shipments found matching criteria.
                        </td>
                      </tr>
                    ) : (
                      filteredShipments.map((s) => (
                        <tr 
                          key={s.id}
                          className="hover:bg-[#f9f9ff] dark:hover:bg-[#1f2636] transition-colors cursor-pointer group"
                          onClick={() => onSelectShipment(s)}
                        >
                          <td className="p-4 font-mono font-bold text-[#0048cd] dark:text-[#80a4ff]">
                            {s.trackingId}
                          </td>
                          <td className="p-4 font-medium text-gray-900 dark:text-white">
                            {s.serviceType}
                          </td>
                          <td className="p-4 text-gray-600 dark:text-gray-300">
                            {s.origin} → {s.destination}
                          </td>
                          <td className="p-4 font-medium text-gray-700 dark:text-gray-300">
                            {s.estimatedDelivery}
                          </td>
                          <td className="p-4">
                            {getStatusBadge(s.status)}
                          </td>
                          <td className="p-4 text-right">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelectShipment(s);
                              }}
                              className="px-3 py-1.5 rounded-lg bg-[#0048cd]/10 text-[#0048cd] hover:bg-[#0048cd] hover:text-white font-semibold transition-all"
                            >
                              Details
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Table Footer */}
              <div className="flex items-center justify-between text-xs text-gray-500 pt-2">
                <span>Showing 1-{filteredShipments.length} of {shipments.length} total records</span>
                <div className="flex gap-2">
                  <button className="px-3 py-1 rounded-lg bg-[#f1f3ff] dark:bg-[#293040] font-semibold text-gray-600 dark:text-gray-300">Prev</button>
                  <button className="px-3 py-1 rounded-lg bg-[#0048cd] text-white font-semibold">1</button>
                  <button className="px-3 py-1 rounded-lg bg-[#f1f3ff] dark:bg-[#293040] font-semibold text-gray-600 dark:text-gray-300">Next</button>
                </div>
              </div>

            </div>
          )}

        </main>
      </div>
    </div>
  );
};
