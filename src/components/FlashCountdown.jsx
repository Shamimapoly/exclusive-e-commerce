"use client";

import { useEffect, useState } from "react";

function getTimeLeft() {
  const now = new Date();
  const end = new Date(now);
  end.setHours(24, 0, 0, 0);

  const seconds = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000));

  return {
    hours: Math.floor(seconds / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  };
}

export default function FlashCountdown() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateTime = () => setTimeLeft(getTimeLeft());
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="flex items-center gap-3 sm:gap-5">
      {units.map((unit) => (
        <div key={unit.label} className="text-center">
          <span className="block text-[10px] leading-4 text-black/60">
            {unit.label}
          </span>
          <strong className="text-2xl font-semibold leading-7">
            {String(unit.value).padStart(2, "0")}
          </strong>
        </div>
      ))}
    </div>
  );
}
