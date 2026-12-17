"use client";

import { Printer } from "lucide-react";

export const PrintButton = () => (
  <button
    type="button"
    onClick={() => window.print()}
    className="flex h-12 cursor-pointer items-center gap-2 rounded-full bg-accent px-6 text-[16px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
  >
    <Printer className="size-5" aria-hidden="true" />
    Imprimir os cartões
  </button>
);
