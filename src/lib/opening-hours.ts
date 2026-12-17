import type { OpeningPeriod } from "@/data/restaurant";

/** Quando abre: daqui a quantos dias (0 = hoje), em que dia da semana (0 = domingo) e a que horas. */
export type NextOpening = { dayOffset: number; weekday: number; /** "HH:MM" */ time: string };

export type OpenStatus = { open: true; closesAt: string } | { open: false; opensAt: NextOpening | null };

const DAY_MINUTES = 24 * 60;

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

/** "18:00" → "18h", "23:30" → "23h30". */
export const formatHour = (time: string) => {
  const [hours, minutes] = time.split(":");
  return `${Number(hours)}h${minutes === "00" ? "" : minutes}`;
};

/**
 * Situação do restaurante em `date`: aberto (e até que horas) ou fechado (e quando abre).
 * Um período que fecha depois da meia-noite continua valendo na madrugada do dia seguinte.
 */
export const getOpenStatus = (periods: OpeningPeriod[], date: Date): OpenStatus => {
  const day = date.getDay();
  const now = date.getHours() * 60 + date.getMinutes();
  const yesterday = (day + 6) % 7;

  const current = periods.find(({ days, open, close }) => {
    const start = toMinutes(open);
    const end = toMinutes(close);
    const crossesMidnight = end <= start;

    if (days.includes(day) && now >= start && now < (crossesMidnight ? DAY_MINUTES : end)) return true;
    return crossesMidnight && days.includes(yesterday) && now < end;
  });

  if (current) return { open: true, closesAt: current.close };

  // Procura a próxima abertura: mais tarde hoje ou em um dos seis dias seguintes.
  for (let offset = 0; offset < 7; offset += 1) {
    const weekday = (day + offset) % 7;
    const next = periods
      .filter(({ days, open }) => days.includes(weekday) && (offset > 0 || toMinutes(open) > now))
      .sort((a, b) => toMinutes(a.open) - toMinutes(b.open))[0];

    if (next) return { open: false, opensAt: { dayOffset: offset, weekday, time: next.open } };
  }

  return { open: false, opensAt: null };
};
