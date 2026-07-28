import { useState, useEffect } from 'react';

export interface Device {
  id: string;
  name: string;
  status: 'online' | 'offline';
  temperature: number;
  humidity: number;
  lastSeen: string;
  ip: string;
  firmware: string;
  location: string;
}

export interface DataPoint {
  time: string;
  temperature: number;
  humidity: number;
}

const names = [
  'Office Sensor A1', 'Warehouse Node B2', 'Server Room C3', 'Lab Monitor D4',
  'Outdoor Station E5', 'Greenhouse F6', 'Cold Storage G7', 'Clean Room H8',
  'Factory Floor I9', 'Data Center J10', 'Kitchen Monitor K11', 'Lobby Sensor L12',
];

const locations = [
  'Building A - Floor 3', 'Warehouse - East Wing', 'Data Center - Rack 14',
  'Lab 2 - Room 101', 'Rooftop - North', 'Greenhouse 1 - Zone B',
  'Cold Storage - Section C', 'Clean Room - Bay 7', 'Factory - Line 3',
  'Data Center - Rack 42', 'Cafeteria - East Wall', 'Main Lobby - Reception',
];

function randomBetween(min: number, max: number) {
  return +(min + Math.random() * (max - min)).toFixed(1);
}

function timeAgo(minutes: number) {
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export function createInitialDevices(): Device[] {
  return names.map((name, i) => ({
    id: `DEV-${String(i + 1).padStart(4, '0')}`,
    name,
    status: Math.random() > 0.25 ? 'online' : 'offline',
    temperature: randomBetween(18, 35),
    humidity: randomBetween(30, 80),
    lastSeen: timeAgo(Math.floor(Math.random() * 120)),
    ip: `192.168.1.${10 + i}`,
    firmware: `v${randomBetween(1, 3).toFixed(1)}.${Math.floor(Math.random() * 10)}`,
    location: locations[i],
  }));
}

export function generateDataPoint(minutesAgo: number): DataPoint {
  const date = new Date(Date.now() - minutesAgo * 60000);
  return {
    time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    temperature: randomBetween(20, 30),
    humidity: randomBetween(40, 70),
  };
}

export function generateChartData(points: number = 24): DataPoint[] {
  return Array.from({ length: points }, (_, i) => generateDataPoint((points - i) * 5));
}

export function useRealtimeData(initialDevices: Device[], intervalMs = 5000) {
  const [devices, setDevices] = useState(initialDevices);
  const [chartData, setChartData] = useState(() => generateChartData());

  useEffect(() => {
    const timer = setInterval(() => {
      setDevices(prev =>
        prev.map(d => ({
          ...d,
          temperature: randomBetween(18, 35),
          humidity: randomBetween(30, 80),
          lastSeen: timeAgo(0),
          status: Math.random() > 0.15 ? d.status : (Math.random() > 0.5 ? 'online' as const : 'offline' as const),
        }))
      );
      setChartData(prev => [
        ...prev.slice(1),
        generateDataPoint(0),
      ]);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs]);

  return { devices, chartData };
}
