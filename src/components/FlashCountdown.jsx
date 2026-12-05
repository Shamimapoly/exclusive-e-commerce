"use client";

import { useEffect, useState } from "react";

function getTimeLeft() {
  const now = new Date();
  const end = new Date(now);
  end.setDate(end.getDate() + 4);
  end.setHours(0, 0, 0, 0);

  const seconds = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000));

  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  };
}

export default function FlashCountdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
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
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="flex items-center gap-3 text-black sm:gap-5">
      {units.map((unit, index) => (
        <div key={unit.label} className="flex items-end gap-3 sm:gap-5">
          <div className="text-center">
            <span className="block text-[10px] leading-4 text-black/60">
              {unit.label}
            </span>
            <strong className="text-2xl font-semibold leading-7">
              {String(unit.value).padStart(2, "0")}
            </strong>
          </div>
          {index < units.length - 1 && (
            <span className="pb-0.5 text-2xl font-semibold leading-7 text-[#DB4444]">
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
