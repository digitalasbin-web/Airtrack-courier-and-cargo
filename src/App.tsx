import { useState } from 'react';
import { NavTab, Shipment } from './types';
import { INITIAL_SHIPMENTS } from './data/mockData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/views/HomeView';
import { DashboardView } from './components/views/DashboardView';
import { CalculatorView } from './components/views/CalculatorView';
import { CompanyView } from './components/views/CompanyView';
import { TrackingModal } from './components/TrackingModal';
import { NewShipmentModal } from './components/NewShipmentModal';
import { ShipmentDetailsDrawer } from './components/ShipmentDetailsDrawer';

export function App() {
  const [currentTab, setCurrentTab] = useState<NavTab>('services');
  const [shipments, setShipments] = useState<Shipment[]>(INITIAL_SHIPMENTS);

  const [isTrackingModalOpen, setIsTrackingModalOpen] = useState(false);
  const [isShipModalOpen, setIsShipModalOpen] = useState(false);
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);

  // Handle tracking search
  const handleTrackSearch = (trackingId: string) => {
    setIsTrackingModalOpen(false);
    const existing = shipments.find(s => s.trackingId.toLowerCase() === trackingId.toLowerCase());
    if (existing) {
      setSelectedShipment(existing);
    } else {
      // Dynamic generated shipment result
      const newDynamicShipment: Shipment = {
        id: Date.now().toString(),
        trackingId: trackingId.startsWith('#') ? trackingId : `#${trackingId}`,
        serviceType: 'Priority Air Express',
        origin: 'Zurich Hub (ZRH)',
        destination: 'Destination Hub',
        estimatedDelivery: 'Oct 28, 2026',
        status: 'In Transit',
        weight: '6.8 kg',
        sender: 'Global Express Partner',
        recipient: 'AirTrack Consignee',
        events: [
          { time: 'Jul 30, 08:00 AM', location: 'Zurich Cargo Hub', description: 'Package processed & customs cleared', completed: true },
          { time: 'Jul 30, 11:30 AM', location: 'Flight AT-702', description: 'In flight to destination international gateway', completed: true },
          { time: 'Pending', location: 'Destination Hub', description: 'Scheduled arrival & local dispatch', completed: false }
        ]
      };
      setSelectedShipment(newDynamicShipment);
    }
  };

  const handleAddShipment = (newShipment: Shipment) => {
    setShipments(prev => [newShipment, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-[#0048cd]/20">
      {/* Sticky Header Navbar */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        onOpenTrackModal={() => setIsTrackingModalOpen(true)}
        onOpenShipModal={() => setIsShipModalOpen(true)}
      />

      {/* Main Body View */}
      <main className="flex-1">
        {currentTab === 'services' || currentTab === 'solutions' ? (
          <HomeView
            onTrack={handleTrackSearch}
            onSelectTab={setCurrentTab}
            onOpenShipModal={() => setIsShipModalOpen(true)}
          />
        ) : currentTab === 'network' ? (
          <CalculatorView
            onOpenShipModal={() => setIsShipModalOpen(true)}
          />
        ) : currentTab === 'company' ? (
          <CompanyView />
        ) : currentTab === 'dashboard' ? (
          <DashboardView
            shipments={shipments}
            onOpenShipmentModal={() => setIsShipModalOpen(true)}
            onOpenTrackingModal={(id) => {
              if (id) handleTrackSearch(id);
              else setIsTrackingModalOpen(true);
            }}
            onSelectShipment={setSelectedShipment}
          />
        ) : null}
      </main>

      {/* Footer */}
      <Footer
        onSelectTab={setCurrentTab}
        onOpenTrackModal={() => setIsTrackingModalOpen(true)}
      />

      {/* Tracking Modal */}
      <TrackingModal
        isOpen={isTrackingModalOpen}
        onClose={() => setIsTrackingModalOpen(false)}
        onSearch={handleTrackSearch}
      />

      {/* New Shipment Modal */}
      <NewShipmentModal
        isOpen={isShipModalOpen}
        onClose={() => setIsShipModalOpen(false)}
        onAddShipment={handleAddShipment}
      />

      {/* Shipment Details Drawer */}
      <ShipmentDetailsDrawer
        shipment={selectedShipment}
        onClose={() => setSelectedShipment(null)}
      />
    </div>
  );
}

export default App;
