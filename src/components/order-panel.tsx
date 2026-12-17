"use client";

import { useId, useRef, useState } from "react";
import { restaurant, type ServiceMode } from "@/data/restaurant";
import { itemText, restaurantText } from "@/data/translations";
import { useText } from "@/lib/use-text";
import { clearCart, restoreCart, type Cart } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";
import { buildOrderMessage, buildWhatsAppUrl, getOrderTotal, type OrderDetails, type OrderLine } from "@/lib/order";
import { QuantityStepper } from "./quantity-stepper";

type OrderPanelProps = {
  cart: Cart;
  lines: OrderLine[];
  details: OrderDetails;
  onDetailsChange: (details: OrderDetails) => void;
};

const fieldClass =
  "mt-2 w-full rounded-xl border border-field bg-page px-4 py-3 text-[17px] placeholder:text-ink-soft focus-visible:border-accent focus-visible:outline-none aria-invalid:border-danger";

type PlaceField = { label: string; placeholder: string; inputMode: "numeric" | "text"; error: string };

/**
 * Conteúdo do pedido: itens, forma de receber, dados e envio.
 * Aparece dentro do diálogo no celular e na coluna lateral no desktop.
 */
export const OrderPanel = ({ cart, lines, details, onDetailsChange }: OrderPanelProps) => {
  const formId = useId();
  const placeRef = useRef<HTMLInputElement>(null);
  const [showPlaceError, setShowPlaceError] = useState(false);
  const [cleared, setCleared] = useState<Cart | null>(null);
  const { lang, t } = useText();

  const placeFields: Partial<Record<ServiceMode, PlaceField>> = {
    mesa: { label: t.tableNumber, placeholder: t.tablePlaceholder, inputMode: "numeric", error: t.tableError },
    entrega: {
      label: t.deliveryAddress,
      placeholder: t.deliveryPlaceholder,
      inputMode: "text",
      error: t.deliveryError,
    },
  };

  const { mode, name, place, notes } = details;
  const placeField = placeFields[mode];
  const placeMissing = Boolean(placeField) && place.trim() === "";
  const placeInvalid = showPlaceError && placeMissing;
  const orderUrl = buildWhatsAppUrl(buildOrderMessage(lines, details));

  const update = (patch: Partial<OrderDetails>) => onDetailsChange({ ...details, ...patch });

  if (lines.length === 0) {
    return (
      <div className="px-5 py-12 text-center">
        <p className="text-[17px] font-medium">{t.emptyOrder}</p>
        <p className="mt-1 text-[15px] text-ink-soft">{t.emptyHint}</p>
        {cleared && (
          <button
            type="button"
            onClick={() => {
              restoreCart(cleared);
              setCleared(null);
            }}
            className="mx-auto mt-5 flex h-12 cursor-pointer items-center rounded-full border border-field px-6 text-[16px] font-semibold transition-colors hover:bg-surface"
          >
            {t.undoClear}
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      <div data-sheet-scroll className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-4">
        <ul className="divide-y divide-line">
          {lines.map(({ item, quantity, total }) => (
            <li key={item.id} className="flex items-center gap-3 py-3.5">
              <div className="min-w-0 flex-1">
                <p className="text-[17px] leading-tight font-medium">{itemText(item, lang).name}</p>
                <p className="mt-1 text-[15px] text-ink-soft tabular-nums">{formatPrice(total)}</p>
              </div>
              <QuantityStepper itemId={item.id} itemName={itemText(item, lang).name} quantity={quantity} />
            </li>
          ))}
        </ul>

        <fieldset className="mt-3">
          <legend className="text-[15px] font-medium">{t.howToReceive}</legend>
          <div className="mt-2 flex rounded-full bg-surface p-1">
            {restaurant.serviceModes.map((option) => (
              <label
                key={option}
                className="flex h-11 flex-1 cursor-pointer items-center justify-center rounded-full px-2 text-center text-[15px] font-medium text-ink-soft transition-colors has-checked:bg-page has-checked:text-ink has-checked:shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-accent"
              >
                <input
                  type="radio"
                  name={`${formId}-mode`}
                  value={option}
                  checked={mode === option}
                  onChange={() => {
                    setShowPlaceError(false);
                    update({ mode: option, place: "" });
                  }}
                  className="sr-only"
                />
                {t.modes[option]}
              </label>
            ))}
          </div>
        </fieldset>

        {placeField && (
          <label className="mt-4 block text-[15px] font-medium">
            {placeField.label}
            <input
              ref={placeRef}
              type="text"
              inputMode={placeField.inputMode}
              value={place}
              onChange={(event) => update({ place: event.target.value })}
              placeholder={placeField.placeholder}
              autoComplete={mode === "entrega" ? "street-address" : "off"}
              aria-invalid={placeInvalid || undefined}
              aria-describedby={placeInvalid ? `${formId}-place-error` : undefined}
              className={fieldClass}
            />
            {placeInvalid && (
              <span
                id={`${formId}-place-error`}
                role="alert"
                className="mt-1.5 block text-[14px] font-medium text-danger"
              >
                {placeField.error}
              </span>
            )}
          </label>
        )}
        {mode === "entrega" && <p className="mt-2 text-[13px] text-ink-soft">{restaurantText(lang).deliveryNote}</p>}

        <label className="mt-4 block text-[15px] font-medium">
          {t.yourName} <span className="font-normal text-ink-soft">{t.optional}</span>
          <input
            type="text"
            value={name}
            onChange={(event) => update({ name: event.target.value })}
            placeholder={t.namePlaceholder}
            autoComplete="given-name"
            className={fieldClass}
          />
        </label>

        <label className="mt-4 block text-[15px] font-medium">
          {t.notes} <span className="font-normal text-ink-soft">{t.optional}</span>
          <textarea
            value={notes}
            onChange={(event) => update({ notes: event.target.value })}
            placeholder={t.notesPlaceholder}
            rows={2}
            className={`${fieldClass} resize-none`}
          />
        </label>

        <button
          type="button"
          onClick={() => {
            setCleared(cart);
            clearCart();
          }}
          className="mx-auto mt-3 flex h-11 cursor-pointer items-center px-4 text-[15px] font-medium text-ink-soft underline-offset-4 hover:text-ink hover:underline"
        >
          {t.clearOrder}
        </button>
      </div>

      {/* Fora da área rolável: total e botão de enviar sempre à vista, também com o teclado aberto. */}
      <div className="border-t border-line px-5 pt-3 pb-4">
        <div className="flex items-baseline justify-between">
          <span className="text-[17px] font-medium">{t.total}</span>
          <span className="text-xl font-semibold tracking-tight tabular-nums">{formatPrice(getOrderTotal(lines))}</span>
        </div>
        <a
          href={orderUrl}
          target="_blank"
          rel="noreferrer"
          onClick={(event) => {
            if (!placeMissing) return;
            // Falta a mesa ou o endereço: em vez de abrir o WhatsApp, mostra o erro e leva ao campo.
            event.preventDefault();
            setShowPlaceError(true);
            placeRef.current?.focus();
          }}
          className="mt-3 flex h-14 items-center justify-center rounded-full bg-accent px-6 text-center text-[17px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
        >
          {t.send}
        </a>
        <p className="mt-2 text-center text-[13px] text-ink-soft">{t.sendHint}</p>
      </div>
    </>
  );
};
