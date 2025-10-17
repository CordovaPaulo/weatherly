'use client';

import { use, useEffect, useState } from 'react';
import SearchBar from '@/components/searchbar';
import WeatherCard from '@/components/weathercard';
import Loader from '@/components/loader';
import NavbarWrapper from '@/components/navbar-wrapper';
import Footer from '@/components/footer';
import { fetchWeather } from '@/utils/weatherFetch';
import { getDeviceLocation } from '@/utils/getDeviceLocation';

const API_KEY = 'd1d8bf38d7784a5688a123524251610';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [weather, setWeather] = useState<{ temperature?: number; condition?: string; location?: string | null; iconUrl?: string } | null>(null);

  useEffect(() => {
    getDeviceLocation().then(async (coords) => {
      if (!coords) {
        setLoading(false);
        setWeather({temperature: undefined, condition: 'Unknown', location:"Location Unavailable"});
        return;
      }
      const { latitude, longitude } = coords;
      const query = `${latitude},${longitude}`;
      if (query) {
        setLoading(true);
        const weatherData = await fetchWeather(query, API_KEY);
        setWeather({ ...weatherData, location: "Your Location" });
        setLoading(false);
      }
    })
  }, []);

  return (
    <main className="min-h-screen bg-gray-900 flex flex-col">
      <NavbarWrapper />
      <div className="flex-1 flex flex-col items-center justify-center px-2 md:px-8">
        <section className="p-2 md:p-6">
          <h1 className="text-3xl md:text-4xl font-bold text-white text-center mt-3">Welcome to Weatherly</h1>
          <p className="text-white text-center mt-4 text-base md:text-lg">
            Your go-to app for real-time weather updates.
          </p>
        </section>
        <section className="w-full max-w-md md:max-w-xl lg:max-w-2xl px-4 py-2">
          <SearchBar />
        </section>
        <section className="flex flex-col items-center justify-start w-full max-w-md md:max-w-xl lg:max-w-2xl px-4 mt-2 mb-5">
          {loading ? (
            <Loader />
          ) : (
            <WeatherCard
              location={weather?.location}
              temperature={weather?.temperature}
              condition={weather?.condition}
              iconUrl={weather?.iconUrl}
            />
          )}
        </section>
      </div>
      <Footer />
    </main>
  )
}