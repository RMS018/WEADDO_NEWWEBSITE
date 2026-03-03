import React, { useEffect, useState } from 'react';

export const FilmOverlay = () => {
  const [timecode, setTimecode] = useState("00:00:00:00");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const ms = Math.floor(now.getMilliseconds() / 10).toString().padStart(2, '0');
      const s = now.getSeconds().toString().padStart(2, '0');
      const m = now.getMinutes().toString().padStart(2, '0');
      const h = now.getHours().toString().padStart(2, '0');
      setTimecode(`${h}:${m}:${s}:${ms}`);
    }, 41); // Approx 24fps
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden mix-blend-multiply opacity-50">
      {/* Corner Brackets */}
      <div className="absolute top-8 left-8 w-8 h-8 border-t-2 border-l-2 border-indigo-600/30" />
      <div className="absolute top-8 right-8 w-8 h-8 border-t-2 border-r-2 border-indigo-600/30" />
      <div className="absolute bottom-8 left-8 w-8 h-8 border-b-2 border-l-2 border-indigo-600/30" />
      <div className="absolute bottom-8 right-8 w-8 h-8 border-b-2 border-r-2 border-indigo-600/30" />

      {/* Reel Label */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 text-xs font-mono font-bold tracking-[0.2em] text-indigo-600/40 uppercase">
        REEL 01 • Weaddo Future
      </div>

      {/* Timecode */}
      <div className="absolute bottom-8 right-8 text-xs font-mono font-bold tracking-widest text-indigo-600/40">
        TC {timecode}
      </div>

      {/* Left Axis Ticks */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 h-32 flex flex-col justify-between items-center opacity-30">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="w-2 h-[1px] bg-indigo-600" />
        ))}
      </div>

      {/* Subtle Scanlines - bluish tint */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(79,70,229,0.02)_50%),linear-gradient(90deg,rgba(79,70,229,0.03),rgba(255,255,255,0.01),rgba(79,70,229,0.03))] bg-[length:100%_4px,3px_100%] pointer-events-none" />
    </div>
  );
};