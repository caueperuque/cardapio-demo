import Image from "next/image";
import type { MenuItem } from "@/data/restaurant";
import { formatPrice } from "@/lib/format";
import { QuantityStepper } from "./quantity-stepper";

type MenuItemRowProps = {
  item: MenuItem;
  quantity: number;
};

export const MenuItemRow = ({ item, quantity }: MenuItemRowProps) => (
  <li className={`flex items-center gap-4 py-5 ${item.unavailable ? "opacity-55" : ""}`}>
    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <h3 className="text-[17px] font-semibold tracking-tight">{item.name}</h3>
        {item.tag && (
          <span className="rounded-full bg-surface px-2.5 py-0.5 text-xs font-medium text-ink-soft">{item.tag}</span>
        )}
      </div>
      <p className="mt-1 text-[15px] leading-snug text-ink-soft">{item.description}</p>
      <p className="mt-2 text-[15px] font-medium tabular-nums">{formatPrice(item.price)}</p>
    </div>

    {item.image && (
      <Image
        src={item.image}
        alt=""
        width={176}
        height={176}
        className="size-22 shrink-0 rounded-2xl object-cover"
      />
    )}

    {item.unavailable ? (
      <span className="shrink-0 text-[13px] font-medium text-ink-soft">Indisponível hoje</span>
    ) : (
      <div className="shrink-0">
        <QuantityStepper itemId={item.id} itemName={item.name} quantity={quantity} />
      </div>
    )}
  </li>
);
