"use client";

import { X } from "lucide-react";
import { useId, type ReactNode, type RefObject } from "react";
import { useBackdropClose } from "@/lib/use-backdrop-close";
import { useText } from "@/lib/use-text";

type CartSheetProps = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  onClosed: () => void;
  children: ReactNode;
};

/** Pedido no celular: folha que sobe do rodapé. No desktop o pedido fica na coluna lateral. */
export const CartSheet = ({ dialogRef, onClosed, children }: CartSheetProps) => {
  const titleId = useId();
  const { t } = useText();
  const close = () => dialogRef.current?.close();
  const backdropClose = useBackdropClose(close);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClosed}
      {...backdropClose}
      className="sheet fixed inset-x-0 top-auto bottom-0 m-0 mx-auto max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-3xl bg-page p-0 text-ink backdrop:bg-black/45 sm:inset-0 sm:m-auto sm:h-fit sm:max-h-[88dvh] sm:max-w-md sm:rounded-3xl"
    >
      <div className="flex max-h-[92dvh] flex-col sm:max-h-[88dvh]">
        <header className="flex items-center justify-between border-b border-line px-5 py-3">
          <h2 id={titleId} className="text-xl font-semibold tracking-tight">
            {t.yourOrder}
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label={t.closeOrder}
            className="flex size-11 cursor-pointer items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-surface hover:text-ink"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
};
