"use client";

import { useEffect, useState } from "react";

export function LocationClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const t = new Date().toLocaleTimeString("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      setTime(t);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 py-2 font-medium pointer-events-none">
  <span className="text-[#5196F8] text-lg font-roman">
    Rajasthan/India
  </span>

  <span className="font-roman text-[#5196F8]">
    {time}
  </span>
</div>
  );
}