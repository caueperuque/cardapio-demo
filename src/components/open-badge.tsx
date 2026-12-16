"use client";

import { useSyncExternalStore } from "react";
import { restaurant } from "@/data/restaurant";
import { isOpenAt } from "@/lib/opening-hours";

const MINUTE = 60_000;

const subscribe = (onTick: () => void) => {
  const timer = window.setInterval(onTick, MINUTE);
  return () => window.clearInterval(timer);
};

// O minuto atual como número: estável entre renders e muda só quando o relógio vira.
const getMinute = () => Math.floor(Date.now() / MINUTE);
const getServerMinute = () => null;

export const OpenBadge = () => {
  const minute = useSyncExternalStore(subscribe, getMinute, getServerMinute);

  // No servidor não há "agora" do visitante; o selo aparece depois da hidratação.
  if (minute === null) return <span className="inline-block h-7" aria-hidden="true" />;

  const open = isOpenAt(restaurant.hours, new Date(minute * MINUTE));

  return (
    <span className="inline-flex h-7 items-center gap-2 text-[15px] font-medium">
      <span className={`size-2 rounded-full ${open ? "bg-open" : "bg-ink-soft"}`} aria-hidden="true" />
      <span className={open ? "text-open" : "text-ink-soft"}>{open ? "Aberto agora" : "Fechado agora"}</span>
    </span>
  );
};
