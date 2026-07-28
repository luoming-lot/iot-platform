import { useState, useMemo } from 'react';
import Header from './components/Header';
import StatsRow from './components/StatsRow';
import ChartArea from './components/ChartArea';
import DeviceTable from './components/DeviceTable';
import DeviceModal from './components/DeviceModal';
import { createInitialDevices, useRealtimeData } from './data/mockData';
import type { Device } from './data/mockData';

const initialDevices = createInitialDevices();

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
  const { devices, chartData } = useRealtimeData(initialDevices);

  // Sort: online first, then by name
  const sortedDevices = useMemo(
    () => [...devices].sort((a, b) => {
      if (a.status !== b.status) return a.status === 'online' ? -1 : 1;
      return a.name.localeCompare(b.name);
    }),
    [devices]
  );

  return (
    <div className="min-h-screen bg-zinc-950">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="mx-auto max-w-7xl space-y-6 px-6 py-6">
        {activeTab === 'dashboard' && (
          <>
            <StatsRow devices={devices} />
            <ChartArea data={chartData} />
            <div>
              <h2 className="mb-3 text-sm font-semibold text-zinc-400">Device Overview</h2>
              <DeviceTable devices={sortedDevices} onView={setSelectedDevice} />
            </div>
          </>
        )}

        {activeTab === 'devices' && (
          <div>
            <h2 className="mb-3 text-sm font-semibold text-zinc-400">All Devices</h2>
            <DeviceTable devices={sortedDevices} onView={setSelectedDevice} />
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-8 text-center">
            <p className="text-zinc-500">Settings panel — coming soon.</p>
          </div>
        )}
      </main>

      {selectedDevice && (
        <DeviceModal
          device={selectedDevice}
          onClose={() => setSelectedDevice(null)}
        />
      )}
    </div>
  );
}
