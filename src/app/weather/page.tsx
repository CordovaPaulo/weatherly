'use client'

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import WeatherCard from "@/components/weathercard";
import Footer from "@/components/footer";
import NavbarWrapper from "@/components/navbar-wrapper";
import Loader from "@/components/loader";
import { fetchWeather } from "@/utils/weatherFetch";
import { getDeviceLocation } from "@/utils/getDeviceLocation";

const API_KEY = "d1d8bf38d7784a5688a123524251610"; // Replace with your API key

export default function Weather() {
    const searchParams = useSearchParams();
    const query = searchParams?.get("query") ?? "";
    const [location, setLocation] = useState<string>(query);
    const [weather, setWeather] = useState<{ temperature?: number, condition?: string, iconUrl?: string; location?: string | null } | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!query){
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
                    setLocation("Your Location");
                }
            })
        }
        setLoading(true);
        fetchWeather(query, API_KEY)
            .then(setWeather)
            .finally(() => setLoading(false));
    }, [query]);

    return (
        <main className="min-h-screen bg-gray-900 flex flex-col">
            <NavbarWrapper />
            <div className="flex-1 flex flex-col items-center justify-center px-2 md:px-8">
                <section className="p-2 md:p-6">
                    <h1 className="text-3xl md:text-4xl font-bold text-white text-center mt-3">Weather Search Result</h1>
                    <p className="text-white text-center mt-4 text-base md:text-lg">
                        Showing results for: {location}
                    </p>
                </section>
                <section className="flex flex-col items-center justify-start w-full max-w-md md:max-w-xl lg:max-w-2xl px-4 mt-2 mb-5">
                    {loading ? (
                        <Loader />
                    ) : (
                        <WeatherCard
                            location={location}
                            temperature={weather?.temperature}
                            condition={weather?.condition}
                            iconUrl={weather?.iconUrl}
                        />
                    )}
                </section>
            </div>
            <Footer />
        </main>
    );
}