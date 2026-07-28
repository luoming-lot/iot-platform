import { X, Wifi, WifiOff, Thermometer, Droplets, Clock, MapPin, Cpu, Hash } from 'lucide-react';
import type { Device } from '../data/mockData';

interface DeviceModalProps {
  device: Device;
  onClose: () => void;
}

export default function DeviceModal({ device, onClose }: DeviceModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-white">{device.name}</h2>
            <p className="text-xs text-zinc-500">{device.id}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-500 transition-colors hover:bg-zinc-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-5 flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ${
                device.status === 'online'
                  ? 'bg-emerald-500/10 text-emerald-400'
                  : 'bg-zinc-600/20 text-zinc-500'
              }`}
            >
              {device.status === 'online' ? (
                <Wifi className="h-3.5 w-3.5" />
              ) : (
                <WifiOff className="h-3.5 w-3.5" />
              )}
              {device.status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <InfoTile icon={Thermometer} label="Temperature" value={`${device.temperature}°C`} />
            <InfoTile icon={Droplets} label="Humidity" value={`${device.humidity}%`} />
            <InfoTile icon={Clock} label="Last Seen" value={device.lastSeen} />
            <InfoTile icon={MapPin} label="Location" value={device.location} />
            <InfoTile icon={Cpu} label="Firmware" value={device.firmware} />
            <InfoTile icon={Hash} label="IP Address" value={device.ip} />
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoTile({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-3">
      <div className="mb-1 flex items-center gap-1.5 text-xs text-zinc-500">
        <Icon className="h-3 w-3" />
        {label}
      </div>
      <p className="text-sm font-medium text-zinc-200">{value}</p>
    </div>
  );
}
