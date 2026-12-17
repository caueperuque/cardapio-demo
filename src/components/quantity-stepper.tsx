"use client";

import { Minus, Plus } from "lucide-react";
import { setQuantity } from "@/lib/cart-store";
import { useText } from "@/lib/use-text";

type QuantityStepperProps = {
  itemId: string;
  itemName: string;
  quantity: number;
};

const buttonClass =
  "flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-line/50";

export const QuantityStepper = ({ itemId, itemName, quantity }: QuantityStepperProps) => {
  const { t } = useText();

  if (quantity === 0) {
    return (
      <button
        type="button"
        onClick={() => setQuantity(itemId, 1)}
        aria-label={t.add(itemName)}
        className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-field/40 bg-page text-accent transition-colors hover:bg-surface"
      >
        <Plus className="size-5" aria-hidden="true" />
      </button>
    );
  }

  return (
    <div className="flex items-center rounded-full bg-surface">
      <button
        type="button"
        onClick={() => setQuantity(itemId, quantity - 1)}
        aria-label={t.removeOne(itemName)}
        className={buttonClass}
      >
        <Minus className="size-[18px]" aria-hidden="true" />
      </button>
      <span className="min-w-5 text-center text-[15px] font-semibold tabular-nums" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => setQuantity(itemId, quantity + 1)}
        aria-label={t.addOne(itemName)}
        className={buttonClass}
      >
        <Plus className="size-[18px]" aria-hidden="true" />
      </button>
    </div>
  );
};
