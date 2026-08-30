"use client";

import { useState, useEffect } from "react";

export default function Clock() {
  const [time, setTime] = useState(new Date());
  const [name, setName] = useState("");

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("flux-temps-name");
    if (saved) setName(saved);
  }, []);

  const saveName = (value: string) => {
    setName(value);
    localStorage.setItem("flux-temps-name", value);
  };

  const hour = time.getHours();
  let greeting = "Bonsoir";
  if (hour < 12) greeting = "Bonjour";
  else if (hour < 18) greeting = "Bon après-midi";

  const formattedTime = new Intl.DateTimeFormat("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(time);

  const formattedDate = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(time);

  return (
    <div className="glass rounded-2xl p-8 text-center">
      <div className="mb-2">
        <span className="text-2xl font-medium text-white">
          {greeting}
          {name && <span className="ml-2 text-blue-400">{name}</span>}
        </span>
      </div>
      <div className="text-6xl font-bold tracking-tight text-white mb-2">
        {formattedTime}
      </div>
      <div className="text-lg text-slate-300 capitalize mb-6">
        {formattedDate}
      </div>
      <div className="max-w-xs mx-auto">
        <input
          type="text"
          value={name}
          onChange={(e) => saveName(e.target.value)}
          placeholder="Votre prénom..."
          className="w-full rounded-lg bg-slate-800/50 border border-slate-700 px-4 py-2 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-center"
        />
      </div>
    </div>
  );
}