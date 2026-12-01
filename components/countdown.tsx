'use client';

import { useEffect, useState } from 'react';

const target = new Date('2027-08-22T18:00:00+09:00').getTime();

function getRemaining() {
  const distance = Math.max(0, target - Date.now());
  return {
    days: Math.floor(distance / 86_400_000),
    hours: Math.floor((distance / 3_600_000) % 24),
    minutes: Math.floor((distance / 60_000) % 60),
    seconds: Math.floor((distance / 1_000) % 60),
    ended: distance === 0,
  };
}

export function Countdown() {
  const [remaining, setRemaining] = useState<ReturnType<typeof getRemaining> | null>(null);

  useEffect(() => {
    const update = () => setRemaining(getRemaining());
    update();
    const timer = window.setInterval(update, 1_000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    ['DAYS', remaining?.days],
    ['HOURS', remaining?.hours],
    ['MINUTES', remaining?.minutes],
    ['SECONDS', remaining?.seconds],
  ] as const;

  return (
    <div className="countdown" aria-live="polite" aria-label="次回開催までのカウントダウン">
      <div className="countdown-heading">
        <span>COUNTDOWN TO KICK OFF</span>
        <span>2027.08.22 / 18:00</span>
      </div>
      {remaining?.ended ? (
        <p className="countdown-live">THE CLASSICO IS ON.</p>
      ) : (
        <div className="countdown-units">
          {units.map(([label, value]) => (
            <div className="countdown-unit" key={label}>
              <strong>{value == null ? '--' : String(value).padStart(2, '0')}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
