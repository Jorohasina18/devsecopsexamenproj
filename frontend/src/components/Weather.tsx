"use client";

import { useState, useEffect } from "react";

const WEATHER_CODES: Record<number, { label: string; icon: string }> = {
  0: { label: "Ciel dégagé", icon: "☀️" },
  1: { label: "Principalement dégagé", icon: "🌤️" },
  2: { label: "Partiellement nuageux", icon: "⛅" },
  3: { label: "Couvert", icon: "☁️" },
  45: { label: "Brouillard", icon: "🌫️" },
  48: { label: "Brouillard givrant", icon: "🌫️" },
  51: { label: "Bruine légère", icon: "🌦️" },
  53: { label: "Bruine modérée", icon: "🌦️" },
  55: { label: "Bruine dense", icon: "🌦️" },
  61: { label: "Pluie faible", icon: "🌧️" },
  63: { label: "Pluie modérée", icon: "🌧️" },
  65: { label: "Pluie forte", icon: "🌧️" },
  71: { label: "Neige faible", icon: "🌨️" },
  73: { label: "Neige modérée", icon: "🌨️" },
  75: { label: "Neige forte", icon: "❄️" },
  80: { label: "Averses faibles", icon: "🌦️" },
  81: { label: "Averses modérées", icon: "🌧️" },
  82: { label: "Averses violentes", icon: "⛈️" },
  95: { label: "Orage", icon: "⚡" },
  96: { label: "Orage avec grêle", icon: "⛈️" },
  99: { label: "Orage violent", icon: "⛈️" },
};

export default function Weather() {
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=auto`
          );
          const data = await res.json();
          setWeather(data);
        } catch {
          setError("Erreur lors de la récupération de la météo");
        } finally {
          setLoading(false);
        }
      },
      async () => {
        try {
          const res = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=48.8566&longitude=2.3522&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=auto"
          );
          const data = await res.json();
          setWeather(data);
        } catch {
          setError("Erreur lors de la récupération de la météo");
        } finally {
          setLoading(false);
        }
      }
    );
  }, []);

  if (loading) {
    return (
      <div className="glass rounded-2xl p-6">
        <p className="text-slate-300">Chargement de la météo...</p>
      </div>
    );
  }

  if (error || !weather) {
    return (
      <div className="glass rounded-2xl p-6">
        <p className="text-red-400">{error || "Météo indisponible"}</p>
      </div>
    );
  }

  const current = weather.current_weather;
  const daily = weather.daily;
  const code = current.weathercode;
  const weatherInfo = WEATHER_CODES[code] || { label: "Inconnu", icon: "❓" };

  return (
    <div className="glass rounded-2xl p-6">
      <h2 className="text-xl font-semibold mb-4 text-white">Météo</h2>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-5xl mb-2">{weatherInfo.icon}</p>
          <p className="text-3xl font-bold text-white">{Math.round(current.temperature)}°C</p>
          <p className="text-slate-300">{weatherInfo.label}</p>
        </div>
        <div className="text-right text-sm text-slate-300">
          <p>Vent: {current.windspeed} km/h</p>
          <p>Direction: {current.winddirection}°</p>
        </div>
      </div>
      {daily && (
        <div className="mt-4 flex gap-4 overflow-x-auto pb-2">
          {daily.time.map((date: string, i: number) => (
            <div key={date} className="flex flex-col items-center gap-1 min-w-[60px]">
              <span className="text-xs text-slate-400">
                {new Date(date).toLocaleDateString("fr-FR", { weekday: "short" })}
              </span>
              <span className="text-xl">
                {WEATHER_CODES[daily.weathercode[i]]?.icon || "❓"}
              </span>
              <span className="text-xs font-medium text-white">
                {Math.round(daily.temperature_2m_max[i])}°
              </span>
              <span className="text-xs text-slate-400">
                {Math.round(daily.temperature_2m_min[i])}°
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}