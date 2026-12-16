import type { OpeningPeriod } from "@/data/restaurant";

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

const DAY_MINUTES = 24 * 60;

/**
 * Diz se o restaurante está aberto em `date`.
 * Um período que fecha depois da meia-noite continua valendo na madrugada do dia seguinte.
 */
export const isOpenAt = (periods: OpeningPeriod[], date: Date) => {
  const day = date.getDay();
  const now = date.getHours() * 60 + date.getMinutes();
  const yesterday = (day + 6) % 7;

  return periods.some(({ days, open, close }) => {
    const start = toMinutes(open);
    const end = toMinutes(close);
    const crossesMidnight = end <= start;

    if (days.includes(day) && now >= start && now < (crossesMidnight ? DAY_MINUTES : end)) return true;
    return crossesMidnight && days.includes(yesterday) && now < end;
  });
};
