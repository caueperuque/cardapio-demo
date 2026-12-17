"use client";

import { X } from "lucide-react";
import { useId, type RefObject } from "react";
import type { MenuItem } from "@/data/restaurant";
import { itemText } from "@/data/translations";
import { setQuantity } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";
import { useBackdropClose } from "@/lib/use-backdrop-close";
import { useText } from "@/lib/use-text";
import { DishPhoto } from "./dish-photo";
import { QuantityStepper } from "./quantity-stepper";

type ItemSheetProps = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  item: MenuItem | null;
  quantity: number;
  ordering: boolean;
  onClosed: () => void;
};

/** Prato em destaque: foto grande, descrição inteira e, se a casa recebe pedidos, o botão de adicionar. */
export const ItemSheet = ({ dialogRef, item, quantity, ordering, onClosed }: ItemSheetProps) => {
  const titleId = useId();
  const { lang, t } = useText();
  const close = () => dialogRef.current?.close();
  const backdropClose = useBackdropClose(close);
  const text = item && itemText(item, lang);
  const hasPhoto = Boolean(item?.image || item?.art);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClosed}
      {...backdropClose}
      className="sheet fixed inset-x-0 top-auto bottom-0 m-0 mx-auto max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-3xl bg-page p-0 text-ink backdrop:bg-black/45 sm:inset-0 sm:m-auto sm:h-fit sm:max-h-[88dvh] sm:max-w-md sm:rounded-3xl"
    >
      {item && text && (
        <div className="flex max-h-[92dvh] flex-col sm:max-h-[88dvh]">
          <div data-sheet-scroll className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain">
            {hasPhoto && (
              <div className={`relative aspect-4/3 bg-media ${item.unavailable ? "grayscale" : ""}`}>
                <DishPhoto item={item} sizes="(min-width: 640px) 448px, 100vw" />
              </div>
            )}
            <button
              type="button"
              onClick={close}
              aria-label={t.close}
              className="absolute top-3 right-3 flex size-11 cursor-pointer items-center justify-center rounded-full bg-page/90 text-ink shadow-sm transition-colors hover:bg-page"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            <div className={`px-5 pb-5 ${hasPhoto ? "pt-5" : "pt-16"}`}>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <h2 id={titleId} className="text-2xl leading-tight font-semibold tracking-tight">
                  {text.name}
                </h2>
                {text.tag && !item.unavailable && (
                  <span className="rounded-full bg-surface px-2.5 py-0.5 text-xs font-medium text-ink-soft">
                    {text.tag}
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-[17px] font-medium tabular-nums">{formatPrice(item.price)}</p>
              {text.description && <p className="mt-3 text-[17px] leading-snug text-ink-soft">{text.description}</p>}
              {item.unavailable && (
                <p className="mt-4 inline-block rounded-full bg-surface px-3 py-1 text-[14px] font-medium">
                  {t.unavailable}
                </p>
              )}
            </div>
          </div>

          {ordering && !item.unavailable && (
            <div className="border-t border-line px-5 pt-3 pb-4">
              {quantity === 0 ? (
                <button
                  type="button"
                  onClick={() => setQuantity(item.id, 1)}
                  className="flex h-14 w-full cursor-pointer items-center justify-between rounded-full bg-accent px-6 text-[17px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
                >
                  <span>{t.addToOrder}</span>
                  <span className="tabular-nums">{formatPrice(item.price)}</span>
                </button>
              ) : (
                <div className="flex items-center gap-3">
                  <QuantityStepper itemId={item.id} itemName={text.name} quantity={quantity} />
                  <button
                    type="button"
                    onClick={close}
                    className="h-14 flex-1 cursor-pointer rounded-full bg-accent px-5 text-[16px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
                  >
                    {t.keepBrowsing}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
};
