"use client";

import { useSyncExternalStore } from "react";
import { restaurant } from "@/data/restaurant";
import { getOpenStatus, type NextOpening } from "@/lib/opening-hours";
import type { Dictionary } from "@/lib/i18n";
import { useText } from "@/lib/use-text";

const MINUTE = 60_000;

const subscribe = (onTick: () => void) => {
  const timer = window.setInterval(onTick, MINUTE);
  return () => window.clearInterval(timer);
};

// O minuto atual como número: estável entre renders e muda só quando o relógio vira.
const getMinute = () => Math.floor(Date.now() / MINUTE);
const getServerMinute = () => null;

const describeOpening = ({ dayOffset, weekday, time }: NextOpening, t: Dictionary) => {
  const day = dayOffset === 0 ? t.today : dayOffset === 1 ? t.tomorrow : t.weekdays[weekday];
  return t.opensAt(day, t.hour(time));
};

export const OpenStatus = () => {
  const { t } = useText();
  const minute = useSyncExternalStore(subscribe, getMinute, getServerMinute);

  // No servidor não há "agora" do visitante; o texto aparece depois da hidratação.
  if (minute === null) return <span className="text-ink-soft">{t.hours}</span>;

  const status = getOpenStatus(restaurant.hours, new Date(minute * MINUTE));
  const detail = status.open ? t.closesAt(t.hour(status.closesAt)) : status.opensAt && describeOpening(status.opensAt, t);

  return (
    <span className="flex min-w-0 items-center gap-2">
      <span className={`size-2 shrink-0 rounded-full ${status.open ? "bg-open" : "bg-ink-soft"}`} aria-hidden="true" />
      <span className="truncate">
        <span className={`font-medium ${status.open ? "text-open" : "text-ink"}`}>
          {status.open ? t.open : t.closed}
        </span>
        {detail && <span className="text-ink-soft"> · {detail}</span>}
      </span>
    </span>
  );
};
