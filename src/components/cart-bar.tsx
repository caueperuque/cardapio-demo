"use client";

import { formatPrice } from "@/lib/format";
import { useText } from "@/lib/use-text";

type CartBarProps = {
  count: number;
  total: number;
  onOpen: () => void;
};

export const CartBar = ({ count, total, onOpen }: CartBarProps) => {
  const { t } = useText();

  return (
    // No desktop o pedido fica na coluna lateral, então a barra é só do celular e do tablet.
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] lg:hidden">
      <button
        type="button"
        onClick={onOpen}
        className="pointer-events-auto mx-auto flex h-14 w-full max-w-3xl cursor-pointer items-center justify-between rounded-full bg-accent px-6 text-[17px] font-semibold text-accent-ink shadow-[0_8px_30px_rgba(0,0,0,0.22)] transition-transform active:scale-[0.99]"
      >
        <span>
          {t.viewOrder} · {t.items(count)}
        </span>
        <span className="tabular-nums">{formatPrice(total)}</span>
      </button>
    </div>
  );
};
