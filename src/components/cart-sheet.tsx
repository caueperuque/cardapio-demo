"use client";

import { X } from "lucide-react";
import { useId, useState, type RefObject } from "react";
import { restaurant, type ServiceMode } from "@/data/restaurant";
import { clearCart } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";
import {
  buildOrderMessage,
  buildWhatsAppUrl,
  getOrderTotal,
  serviceLabels,
  type OrderLine,
} from "@/lib/order";
import { QuantityStepper } from "./quantity-stepper";

type CartSheetProps = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  lines: OrderLine[];
};

const fieldClass =
  "mt-2 w-full rounded-xl border border-line bg-page px-4 py-3 text-[17px] placeholder:text-ink-soft/70 focus-visible:border-accent focus-visible:outline-none";

const placeFields: Partial<Record<ServiceMode, { label: string; placeholder: string; inputMode: "numeric" | "text" }>> =
  {
    mesa: { label: "Número da mesa", placeholder: "Ex.: 12", inputMode: "numeric" },
    entrega: { label: "Endereço de entrega", placeholder: "Rua, número e bairro", inputMode: "text" },
  };

export const CartSheet = ({ dialogRef, lines }: CartSheetProps) => {
  const formId = useId();
  const [mode, setMode] = useState<ServiceMode>(restaurant.serviceModes[0]);
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [notes, setNotes] = useState("");

  const close = () => dialogRef.current?.close();
  const placeField = placeFields[mode];
  const missingAddress = mode === "entrega" && place.trim() === "";
  const orderUrl = buildWhatsAppUrl(buildOrderMessage(lines, { mode, name, place, notes }));

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={`${formId}-title`}
      // Clique no fundo escuro (o próprio <dialog>, fora do painel) fecha o pedido.
      onClick={(event) => event.target === event.currentTarget && close()}
      className="fixed inset-x-0 top-auto bottom-0 m-0 mx-auto max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-3xl bg-page p-0 text-ink backdrop:bg-black/45 sm:inset-0 sm:m-auto sm:h-fit sm:max-h-[88dvh] sm:max-w-md sm:rounded-3xl"
    >
      <div className="flex max-h-[92dvh] flex-col sm:max-h-[88dvh]">
        <header className="flex items-center justify-between border-b border-line px-5 py-3">
          <h2 id={`${formId}-title`} className="text-xl font-semibold tracking-tight">
            Seu pedido
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Fechar pedido"
            className="flex size-11 cursor-pointer items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-surface hover:text-ink"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="px-5 py-14 text-center">
            <p className="text-[17px] font-medium">Seu pedido está vazio.</p>
            <p className="mt-1 text-[15px] text-ink-soft">Escolha os itens no cardápio e volte aqui para enviar.</p>
          </div>
        ) : (
          <div className="overflow-y-auto overscroll-contain px-5 pb-5">
            <ul className="divide-y divide-line">
              {lines.map(({ item, quantity, total }) => (
                <li key={item.id} className="flex items-center gap-3 py-4">
                  <div className="min-w-0 flex-1">
                    <p className="text-[17px] font-medium">{item.name}</p>
                    <p className="mt-0.5 text-[15px] text-ink-soft tabular-nums">{formatPrice(total)}</p>
                  </div>
                  <QuantityStepper itemId={item.id} itemName={item.name} quantity={quantity} />
                </li>
              ))}
            </ul>

            <fieldset className="mt-4">
              <legend className="text-[15px] font-medium">Como você quer receber?</legend>
              <div className="mt-2 flex rounded-full bg-surface p-1">
                {restaurant.serviceModes.map((option) => (
                  <label
                    key={option}
                    className="flex h-11 flex-1 cursor-pointer items-center justify-center rounded-full px-2 text-center text-[14px] font-medium text-ink-soft transition-colors has-checked:bg-page has-checked:text-ink has-checked:shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-accent"
                  >
                    <input
                      type="radio"
                      name={`${formId}-mode`}
                      value={option}
                      checked={mode === option}
                      onChange={() => {
                        setMode(option);
                        setPlace("");
                      }}
                      className="sr-only"
                    />
                    {serviceLabels[option]}
                  </label>
                ))}
              </div>
            </fieldset>

            {placeField && (
              <label className="mt-4 block text-[15px] font-medium">
                {placeField.label}
                <input
                  type="text"
                  inputMode={placeField.inputMode}
                  value={place}
                  onChange={(event) => setPlace(event.target.value)}
                  placeholder={placeField.placeholder}
                  autoComplete={mode === "entrega" ? "street-address" : "off"}
                  className={fieldClass}
                />
              </label>
            )}
            {mode === "entrega" && <p className="mt-2 text-[13px] text-ink-soft">{restaurant.deliveryNote}</p>}

            <label className="mt-4 block text-[15px] font-medium">
              Seu nome
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Para chamarmos quando ficar pronto"
                autoComplete="given-name"
                className={fieldClass}
              />
            </label>

            <label className="mt-4 block text-[15px] font-medium">
              Observações
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Sem cebola, ponto da carne, troco para quanto"
                rows={2}
                className={`${fieldClass} resize-none`}
              />
            </label>

            <div className="mt-6 flex items-baseline justify-between border-t border-line pt-4">
              <span className="text-[17px] font-medium">Total</span>
              <span className="text-2xl font-semibold tracking-tight tabular-nums">
                {formatPrice(getOrderTotal(lines))}
              </span>
            </div>

            {missingAddress ? (
              <p className="mt-4 flex h-14 items-center justify-center rounded-full bg-surface px-6 text-center text-[15px] font-medium text-ink-soft">
                Informe o endereço para enviar o pedido
              </p>
            ) : (
              <a
                href={orderUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex h-14 items-center justify-center rounded-full bg-accent px-6 text-[17px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
              >
                Enviar pedido pelo WhatsApp
              </a>
            )}
            <p className="mt-3 text-center text-[13px] text-ink-soft">
              O pedido abre pronto no WhatsApp. Você confere e envia por lá.
            </p>

            <button
              type="button"
              onClick={clearCart}
              className="mx-auto mt-2 flex h-11 cursor-pointer items-center px-4 text-[15px] font-medium text-ink-soft underline-offset-4 hover:text-ink hover:underline"
            >
              Limpar pedido
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
};
