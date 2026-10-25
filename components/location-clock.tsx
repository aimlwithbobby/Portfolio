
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
    <div className="pointer-events-none fixed left-0 right-0 top-0 z-40 flex items-center justify-between px-4 py-2">
      <span className="font-sans text-lg font-normal text-[#045B96]">
        Rajasthan/India
      </span>

      <span className="font-roman text-base font-normal text-[#045B96]">
        {time}
      </span>
    </div>
  );
}
