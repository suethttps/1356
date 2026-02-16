"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [days, setDays] = useState<number>(0);
  const [hours, setHours] = useState<number>(0);
  const [minutes, setMinutes] = useState<number>(0);
  const [seconds, setSeconds] = useState<number>(0);

  useEffect(() => {
    const calculateCountdown = () => {
      // Data inicial: 2 de janeiro de 2026
      const startDate = new Date(2026, 0, 2); // 0 = janeiro
      // Data alvo: 2 de janeiro + 1356 dias
      const targetDate = new Date(startDate.getTime() + 1356 * 24 * 60 * 60 * 1000);
      
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        const h = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const m = Math.floor((difference / (1000 * 60)) % 60);
        const s = Math.floor((difference / 1000) % 60);

        setDays(d);
        setHours(h);
        setMinutes(m);
        setSeconds(s);
      } else {
        setDays(0);
        setHours(0);
        setMinutes(0);
        setSeconds(0);
      }
    };

    calculateCountdown();
    const interval = setInterval(calculateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center gap-2 sm:gap-4">
      <div className="relative w-24 h-24 sm:w-32 sm:h-32 flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br rounded-2xl blur-xl"></div>
        <div className="relative bg-gradient-to-br rounded-2xl p-6 sm:p-8 shadow-2xl border border-orange-400/30">
          <span className="text-4xl sm:text-6xl font-bold text-white tabular-nums">
            {String(value).padStart(2, "0")}
          </span>
        </div>
      </div>
      <span className="text-sm sm:text-lg font-semibold text-zinc-300 uppercase tracking-widest">
        {label}
      </span>
    </div>
  );

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-orange-500/10 to-transparent rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-purple-500/10 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
      </div>

      <main className="relative z-10 flex flex-col items-center justify-center gap-8 sm:gap-12 px-4 py-8">
        {/* Title */}
        <div className="text-center mb-4 sm:mb-8">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-3 sm:mb-4 tracking-tight">
            1356 Days
          </h1>
        </div>

        {/* Countdown */}
        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 lg:gap-8">
          <TimeUnit value={days} label="Dias" />
          <div className="flex flex-col items-center justify-center gap-1.5 text-slate-600">
          </div>
          <TimeUnit value={hours} label="Horas" />
          <div className="flex flex-col items-center justify-center gap-1.5 text-slate-600">
          </div>
          <TimeUnit value={minutes} label="Minutos" />
          <div className="flex flex-col items-center justify-center gap-1.5 text-slate-600">
          </div>
          <TimeUnit value={seconds} label="Segundos" />
        </div>

        {/* Glow effect */}
        <div className="mt-8 sm:mt-12 text-center">
          {/* <div className="inline-block px-6 sm:px-8 py-3 sm:py-4 rounded-full border border-orange-500/50 bg-orange-500/5 backdrop-blur-sm">
            <span className="text-sm sm:text-base text-orange-300 font-semibold uppercase tracking-widest">
              Contador Regressivo Ativo
            </span> 
          </div> */}
        </div>
      </main>
    </div>
  );
}
