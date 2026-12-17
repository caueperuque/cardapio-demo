import type { MenuItem } from "@/data/restaurant";
import { itemText } from "@/data/translations";
import { useText } from "@/lib/use-text";
import { formatPrice } from "@/lib/format";
import { DishPhoto } from "./dish-photo";
import { QuantityStepper } from "./quantity-stepper";

type MenuItemRowProps = {
  item: MenuItem;
  quantity: number;
  /** false = cardápio só para consulta: a linha mostra o prato, sem o botão de adicionar. */
  ordering: boolean;
  /** Abre o prato em destaque, com a foto grande e a descrição inteira. */
  onOpen: () => void;
};

const Thumb = ({ item }: { item: MenuItem }) => {
  if (!item.image && !item.art) return null;

  return (
    <div
      className={`relative size-22 shrink-0 overflow-hidden rounded-2xl bg-media ${item.unavailable ? "opacity-60 grayscale" : ""}`}
    >
      <DishPhoto item={item} sizes="88px" />
    </div>
  );
};

export const MenuItemRow = ({ item, quantity, ordering, onOpen }: MenuItemRowProps) => {
  const { lang, t } = useText();
  const text = itemText(item, lang);

  return (
    <li className="relative flex gap-3.5 border-b border-line py-4">
      <Thumb item={item} />

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h3
            className={`text-[17px] leading-tight font-semibold tracking-tight ${item.unavailable ? "text-ink-soft" : ""}`}
          >
            {/* O botão cobre a linha inteira (::after), então tocar na foto ou no texto abre o prato. */}
            <button
              type="button"
              onClick={onOpen}
              className="cursor-pointer text-left after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-accent"
            >
              {text.name}
            </button>
          </h3>
          {text.tag && !item.unavailable && (
            <span className="rounded-full bg-surface px-2.5 py-0.5 text-xs font-medium text-ink-soft">{text.tag}</span>
          )}
        </div>
        <p className="mt-1 line-clamp-2 text-[15px] leading-snug text-ink-soft">{text.description}</p>

        <div className="mt-auto flex min-h-11 items-center justify-between gap-2 pt-1">
          <p className={`text-[15px] font-medium tabular-nums ${item.unavailable ? "text-ink-soft" : ""}`}>
            {formatPrice(item.price)}
          </p>
          {item.unavailable ? (
            // Selo com texto na cor principal: o aviso é a informação mais importante da linha.
            <span className="rounded-full bg-surface px-3 py-1 text-[13px] font-medium text-ink">{t.unavailable}</span>
          ) : (
            ordering && (
              // Acima do botão que cobre a linha, para o + continuar sendo o + .
              <div className="relative z-10">
                <QuantityStepper itemId={item.id} itemName={text.name} quantity={quantity} />
              </div>
            )
          )}
        </div>
      </div>
    </li>
  );
};
