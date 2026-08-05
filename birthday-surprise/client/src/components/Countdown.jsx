import { useEffect, useMemo, useState } from "react";

// Birthday: July 24. Change BIRTH_MONTH (0-indexed) / BIRTH_DAY if needed.
const BIRTH_MONTH = 6; // July
const BIRTH_DAY = 24;

function getNextBirthday() {
  const now = new Date();
  let year = now.getFullYear();
  let target = new Date(year, BIRTH_MONTH, BIRTH_DAY, 0, 0, 0);
  if (target.getTime() <= now.getTime()) {
    target = new Date(year + 1, BIRTH_MONTH, BIRTH_DAY, 0, 0, 0);
  }
  return target;
}

function diffToParts(target) {
  const total = Math.max(0, target.getTime() - Date.now());
  const days = Math.floor(total / (1000 * 60 * 60 * 24));
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((total / (1000 * 60)) % 60);
  const seconds = Math.floor((total / 1000) % 60);
  return { total, days, hours, minutes, seconds };
}

export default function Countdown() {
  const target = useMemo(() => getNextBirthday(), []);
  const [parts, setParts] = useState(() => diffToParts(target));

  useEffect(() => {
    const id = setInterval(() => setParts(diffToParts(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  if (parts.total <= 0) {
    return <p className="countdown__done">It's the day — happy birthday!</p>;
  }

  const units = [
    { label: "Days", value: parts.days },
    { label: "Hours", value: parts.hours },
    { label: "Minutes", value: parts.minutes },
    { label: "Seconds", value: parts.seconds },
  ];

  return (
    <div className="countdown">
      {units.map((u) => (
        <div className="countdown__unit" key={u.label}>
          <span className="countdown__value">{String(u.value).padStart(2, "0")}</span>
          <span className="countdown__label">{u.label}</span>
        </div>
      ))}
    </div>
  );
}
