import { useEffect, useState } from 'react';
import { Wifi, WifiOff, AlertTriangle, Monitor } from 'lucide-react';
import type { Device } from '../data/mockData';

interface StatsRowProps {
  devices: Device[];
}

interface StatCardProps {
  label: string;
  value: number;
  icon: React.ElementType;
  color: string;
  bgColor: string;
}

function AnimatedCounter({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (display === value) return;
    const diff = value - display;
    const step = Math.max(1, Math.abs(Math.round(diff / 10)));
    const timer = setTimeout(
      () => setDisplay(prev => {
        if (Math.abs(value - prev) < step) return value;
        return prev + (diff > 0 ? step : -step);
      }),
      30
    );
    return () => clearTimeout(timer);
  }, [value, display]);

  return <span className="tabular-nums">{display}</span>;
}

function StatCard({ label, value, icon: Icon, color, bgColor }: StatCardProps) {
  return (
    <div className="group rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 transition-all hover:border-zinc-700 hover:bg-zinc-900">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-400">{label}</p>
          <p className={`mt-1 text-3xl font-bold tabular-nums ${color}`}>
            <AnimatedCounter value={value} />
          </p>
        </div>
        <div className={`rounded-lg p-3 ${bgColor}`}>
          <Icon className={`h-5 w-5 ${color}`} />
        </div>
      </div>
    </div>
  );
}

const stats = [
  { field: 'total', label: 'Total Devices', icon: Monitor, color: 'text-blue-400', bgColor: 'bg-blue-500/10' },
  { field: 'online', label: 'Online', icon: Wifi, color: 'text-emerald-400', bgColor: 'bg-emerald-500/10' },
  { field: 'offline', label: 'Offline', icon: WifiOff, color: 'text-zinc-500', bgColor: 'bg-zinc-500/10' },
  { field: 'alerts', label: 'Alerts', icon: AlertTriangle, color: 'text-amber-400', bgColor: 'bg-amber-500/10' },
] as const;

export default function StatsRow({ devices }: StatsRowProps) {
  const total = devices.length;
  const online = devices.filter(d => d.status === 'online').length;
  const offline = total - online;
  const alerts = devices.filter(d => d.temperature > 32 || d.temperature < 18).length;

  const values: Record<string, number> = { total, online, offline, alerts };

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map(s => (
        <StatCard
          key={s.field}
          label={s.label}
          value={values[s.field]}
          icon={s.icon}
          color={s.color}
          bgColor={s.bgColor}
        />
      ))}
    </div>
  );
}
