'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Navbar } from '../components/Navbar';
import { InfoCard } from '../components/InfoCard';
import { IpInfoFaq } from '@/components/IpInfoFaq';
import 'leaflet/dist/leaflet.css';

// Dynamic imports for map components
const MapContainer = dynamic(() => import('react-leaflet').then(mod => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then(mod => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then(mod => mod.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then(mod => mod.Popup), { ssr: false });

interface LocationInfo {
  ip: string;
  city: string;
  region: string;
  country_name: string;
  postal: string;
  latitude?: number;
  longitude?: number;
}

export default function Home() {
  const [info, setInfo] = useState<LocationInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadMapIcons = async () => {
      if (typeof window !== 'undefined') {
        await import('leaflet-defaulticon-compatibility');
        await import('leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css');
      }
    };

    const fetchData = async () => {
      try {
        const res = await fetch('https://ipapi.co/json/');
        const data = await res.json();
        setInfo(data);
      } catch {
        setError('Could not retrieve location data.');
      }
    };

    loadMapIcons(); // Safe icon setup
    fetchData(); // Load IP/location
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-tr from-sky-100 to-blue-200">
      <Navbar />
      <main className="p-6 flex flex-col items-center gap-8">
        {info ? (
          <InfoCard info={info} />
        ) : error ? (
          <p className="text-red-600 font-medium">{error}</p>
        ) : (
          <p className="text-gray-600 text-lg">Loading location info...</p>
        )}

        {info?.latitude && info?.longitude && (
          <div className="w-full max-w-4xl h-[400px] rounded-lg shadow-lg overflow-hidden border border-blue-300">
            <MapContainer
              center={[info.latitude, info.longitude]}
              zoom={13}
              scrollWheelZoom={false}
              className="h-full w-full"
            >
              <TileLayer
                attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={[info.latitude, info.longitude]}>
                <Popup>
                  You are near <strong>{info.city}, {info.region}</strong>
                </Popup>
              </Marker>
            </MapContainer>
          </div>
        )}
      </main>
      <IpInfoFaq />
    </div>
  );
}
