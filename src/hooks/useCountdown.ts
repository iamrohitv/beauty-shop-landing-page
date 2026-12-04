import { useEffect, useState } from 'react';

export interface CountdownValues {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

const pad = (n: number) => String(Math.max(0, n)).padStart(2, '0');

export function useCountdown(
  initialDays: number,
  initialHours: number,
  initialMinutes: number,
  initialSeconds: number,
): CountdownValues {
  const initialTotal =
    initialDays * 86400 + initialHours * 3600 + initialMinutes * 60 + initialSeconds;

  const [remaining, setRemaining] = useState(initialTotal);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : initialTotal));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [initialTotal]);

  const days = Math.floor(remaining / 86400);
  const hours = Math.floor((remaining % 86400) / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;

  return {
    days: pad(days),
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
  };
}
