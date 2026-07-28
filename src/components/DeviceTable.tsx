import { Eye } from 'lucide-react';
import type { Device } from '../data/mockData';

interface DeviceTableProps {
  devices: Device[];
  onView: (device: Device) => void;
}

export default function DeviceTable({ devices, onView }: DeviceTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/60">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-900/80">
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Name
              </th>
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Status
              </th>
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Temperature
              </th>
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Humidity
              </th>
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Last Seen
              </th>
              <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {devices.map((device) => (
              <tr
                key={device.id}
                className="transition-colors hover:bg-zinc-800/50"
              >
                <td className="px-5 py-4">
                  <p className="font-medium text-zinc-200">{device.name}</p>
                  <p className="mt-0.5 text-xs text-zinc-500">{device.id}</p>
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                      device.status === 'online'
                        ? 'bg-emerald-500/10 text-emerald-400'
                        : 'bg-zinc-600/20 text-zinc-500'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        device.status === 'online' ? 'bg-emerald-400' : 'bg-zinc-500'
                      }`}
                    />
                    {device.status}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <span className={device.temperature > 32 || device.temperature < 18 ? 'text-amber-400' : 'text-zinc-200'}>
                    {device.temperature}°C
                  </span>
                </td>
                <td className="px-5 py-4 text-zinc-300">{device.humidity}%</td>
                <td className="px-5 py-4 text-zinc-500">{device.lastSeen}</td>
                <td className="px-5 py-4 text-right">
                  <button
                    onClick={() => onView(device)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-700 hover:text-white"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
