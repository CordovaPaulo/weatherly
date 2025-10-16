'use client'
import React, { JSX, useState } from "react";

type WeatherCardProps = {
  location?: string | null;
  temperature?: number | string;
  condition?: string;
  iconUrl?: string; 
};

export default function WeatherCard({ location, temperature, condition, iconUrl }: WeatherCardProps) {
  return (
    <div className="bg-white p-6 md:p-10 rounded-lg shadow-md w-full max-w-md md:max-w-xl lg:max-w-2xl mx-auto my-0">
      <div className="flex flex-col items-center gap-4">
        <div className="text-lg md:text-2xl font-bold text-gray-800 text-center w-full">
          {location}
        </div>
        <div className="flex justify-center my-2">
          {iconUrl && (
            <img
              src={iconUrl.startsWith("//") ? `https:${iconUrl}` : iconUrl}
              alt={condition}
              className="w-20 h-20 md:w-28 md:h-28 object-contain"
            />
          )}
        </div>
        <div className="text-gray-600 w-full text-center text-base md:text-lg">
          Temperature: {temperature}{typeof temperature === "number" ? "°C" : ""}
        </div>
        <div className="text-gray-600 w-full text-center text-base md:text-lg">
          Condition: <span className="font-medium">{condition}</span>
        </div>
      </div>
    </div>
  );
}