"use client";

import { ArrowUpRight, Check, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { restaurant, type MenuItem } from "@/data/restaurant";
import { openWithHistory, releaseHistory } from "@/lib/dialog-history";
import { formatPrice, normalize, pluralize } from "@/lib/format";
import { deleteItem, resetMenu, setItemUnavailable, useMenu } from "@/lib/menu-store";
import { DishPhoto } from "../dish-photo";
import { ThemeToggle } from "../theme-toggle";
import { Select } from "../ui/select";
import { Switch } from "../ui/switch";
import { ItemForm } from "./item-form";

const ALL = "todas";
const FORM_DIALOG = "item";
const NOTICE_TIME = 3500;

type FormTarget = { item?: MenuItem; categoryId?: string; session: number };

const iconButton =
  "flex size-11 cursor-pointer items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-surface hover:text-ink";

export const Painel = () => {
  const menu = useMenu();
  const filterLabelId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dirtyRef = useRef(false);
  const noticeTimer = useRef(0);

  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState(ALL);
  const [target, setTarget] = useState<FormTarget | null>(null);
  const [confirmingDiscard, setConfirmingDiscard] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [notice, setNotice] = useState("");

  const total = menu.reduce((sum, category) => sum + category.items.length, 0);

  const rows = useMemo(() => {
    const term = normalize(query.trim());
    return menu
      .filter((category) => categoryId === ALL || category.id === categoryId)
      .flatMap((category) =>
        category.items
          .filter((item) => !term || normalize(item.name).includes(term))
          .map((item) => ({ item, category })),
      );
  }, [menu, query, categoryId]);

  const categoryOptions = [
    { value: ALL, label: "Todas as categorias" },
    ...restaurant.categories.map(({ id, name }) => ({ value: id, label: name })),
  ];

  const showNotice = (message: string) => {
    window.clearTimeout(noticeTimer.current);
    setNotice(message);
    noticeTimer.current = window.setTimeout(() => setNotice(""), NOTICE_TIME);
  };

  const handleDirtyChange = useCallback((dirty: boolean) => {
    dirtyRef.current = dirty;
  }, []);

  const openForm = (item?: MenuItem, itemCategoryId?: string) => {
    dirtyRef.current = false;
    setConfirmingDiscard(false);
    setTarget((current) => ({ item, categoryId: itemCategoryId, session: (current?.session ?? 0) + 1 }));
    openWithHistory(dialogRef.current, FORM_DIALOG);
  };

  const closeForm = () => dialogRef.current?.close();

  /** Fechar sem salvar: com algo preenchido, pergunta antes de descartar. */
  const requestClose = () => {
    if (dirtyRef.current) setConfirmingDiscard(true);
    else closeForm();
  };

  // O painel é sempre em português, mesmo quando o cardápio abriu em outro idioma neste aparelho.
  useEffect(() => {
    const previous = document.documentElement.lang;
    document.documentElement.lang = "pt-BR";
    return () => {
      document.documentElement.lang = previous;
    };
  }, []);

  // Voltar do celular com o formulário aberto passa pela mesma pergunta do X.
  useEffect(() => {
    const handleBack = () => {
      const dialog = dialogRef.current;
      if (!dialog?.open) return;

      if (dirtyRef.current) {
        // Devolve a entrada do histórico que o voltar consumiu e pergunta antes de descartar.
        window.history.pushState({ dialog: FORM_DIALOG }, "", window.location.href);
        setConfirmingDiscard(true);
      } else {
        dialog.close();
      }
    };
    window.addEventListener("popstate", handleBack);
    return () => window.removeEventListener("popstate", handleBack);
  }, []);

  return (
    <>
      <header className="bar sticky top-0 z-30 border-b border-line/60">
        <div className="mx-auto flex h-13 max-w-4xl items-center justify-between px-5">
          <p className="text-[17px] font-semibold tracking-tight">
            {restaurant.name} <span className="font-normal text-ink-soft">· Painel</span>
          </p>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Link
              href="/qr"
              className="hidden h-11 items-center rounded-full px-3 text-[15px] font-medium transition-colors hover:bg-surface sm:flex"
            >
              QR das mesas
            </Link>
            <Link
              href="/"
              className="flex h-11 items-center gap-1 rounded-full px-3 text-[15px] font-medium transition-colors hover:bg-surface"
            >
              Ver cardápio
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-5 pt-6 pb-24">
        <p className="rounded-2xl bg-surface px-4 py-3 text-[14px] leading-relaxed text-ink-soft">
          <strong className="font-semibold text-ink">Painel de demonstração.</strong> O que você mudar aqui aparece no
          cardápio, mas fica salvo só neste navegador. No cardápio de verdade, o painel tem login e as mudanças valem
          para todos os clientes na hora.
        </p>

        <div className="mt-8 flex items-end justify-between gap-4">
          <div>
            <h1 className="display text-[32px] sm:text-[40px]">Itens</h1>
            <p className="mt-1 text-[15px] text-ink-soft">{pluralize(total, "item cadastrado", "itens cadastrados")}</p>
          </div>
          <button
            type="button"
            onClick={() => openForm()}
            className="flex h-12 shrink-0 cursor-pointer items-center gap-2 rounded-full bg-accent px-5 text-[16px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
          >
            <Plus className="size-5" aria-hidden="true" />
            Novo item
          </button>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-[minmax(0,1fr)_16rem]">
          <label className="relative block">
            <span className="sr-only">Buscar item pelo nome</span>
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-[18px] -translate-y-1/2 text-ink-soft"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar item pelo nome"
              enterKeyHint="search"
              onKeyDown={(event) => event.key === "Enter" && event.currentTarget.blur()}
              className="h-12 w-full rounded-xl border border-field bg-page pr-4 pl-11 text-[16px] placeholder:text-ink-soft focus-visible:border-accent focus-visible:outline-none"
            />
          </label>
          <div>
            <span id={filterLabelId} className="sr-only">
              Filtrar por categoria
            </span>
            <Select
              value={categoryId}
              onChange={setCategoryId}
              options={categoryOptions}
              labelledBy={filterLabelId}
              searchable={false}
            />
          </div>
        </div>

        {total === 0 ? (
          <div className="mt-6 rounded-3xl border border-line px-6 py-14 text-center">
            <p className="text-[17px] font-medium">O cardápio está vazio.</p>
            <p className="mt-1 text-[15px] text-ink-soft">Cadastre o primeiro item: nome, preço e uma foto.</p>
            <button
              type="button"
              onClick={() => openForm()}
              className="mx-auto mt-5 flex h-12 cursor-pointer items-center gap-2 rounded-full bg-accent px-6 text-[16px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
            >
              <Plus className="size-5" aria-hidden="true" />
              Cadastrar item
            </button>
          </div>
        ) : rows.length === 0 ? (
          <p className="py-14 text-center text-[17px] text-ink-soft">Nenhum item encontrado com esse filtro.</p>
        ) : (
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {rows.map(({ item, category }) => (
              <li key={item.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
                <div className="flex min-w-0 flex-1 basis-64 items-center gap-3.5">
                  <div
                    className={`relative size-16 shrink-0 overflow-hidden rounded-xl bg-media ${item.unavailable ? "opacity-60 grayscale" : ""}`}
                  >
                    <DishPhoto item={item} sizes="64px" />
                  </div>
                  <div className="min-w-0">
                    <p className="line-clamp-2 text-[17px] leading-tight font-medium">{item.name}</p>
                    <p className="mt-1 text-[15px] text-ink-soft tabular-nums">
                      {category.name} · {formatPrice(item.price)}
                    </p>
                  </div>
                </div>

                {deletingId === item.id ? (
                  <div className="flex flex-1 basis-full items-center justify-end gap-2 sm:basis-auto">
                    <span className="mr-auto text-[15px] font-medium sm:mr-2">Excluir este item?</span>
                    <button
                      type="button"
                      autoFocus
                      onClick={() => setDeletingId(null)}
                      className="h-11 cursor-pointer rounded-full border border-field px-4 text-[15px] font-medium transition-colors hover:bg-surface"
                    >
                      Manter
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        deleteItem(item.id);
                        setDeletingId(null);
                        showNotice("Item excluído.");
                      }}
                      className="h-11 cursor-pointer rounded-full bg-danger px-4 text-[15px] font-semibold text-page transition-opacity hover:opacity-90"
                    >
                      Excluir item
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-1 basis-full items-center justify-between gap-1 sm:flex-none sm:basis-auto sm:justify-end sm:gap-3">
                    <Switch
                      checked={Boolean(item.unavailable)}
                      onChange={(unavailable) => {
                        setItemUnavailable(item.id, unavailable);
                        showNotice(unavailable ? `${item.name}: em falta hoje.` : `${item.name}: disponível de novo.`);
                      }}
                      label="Em falta"
                    />
                    <div className="flex items-center">
                      <button
                        type="button"
                        onClick={() => openForm(item, category.id)}
                        aria-label={`Editar ${item.name}`}
                        className={iconButton}
                      >
                        <Pencil className="size-[18px]" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingId(item.id)}
                        aria-label={`Excluir ${item.name}`}
                        className={iconButton}
                      >
                        <Trash2 className="size-[18px]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-12 border-t border-line pt-6">
          <h2 className="text-[17px] font-semibold">QR das mesas</h2>
          <p className="mt-1 text-[15px] text-ink-soft">Cartões com o QR do cardápio, prontos para imprimir.</p>
          <Link
            href="/qr"
            className="mt-4 inline-flex h-11 items-center rounded-full border border-field px-4 text-[15px] font-medium transition-colors hover:bg-surface"
          >
            Abrir os cartões
          </Link>
        </div>

        <div className="mt-10 border-t border-line pt-6">
          <h2 className="text-[17px] font-semibold">Voltar ao cardápio de exemplo</h2>
          <p className="mt-1 text-[15px] text-ink-soft">
            Apaga tudo o que foi cadastrado ou alterado neste navegador e traz de volta os itens da demonstração.
          </p>
          {confirmingReset ? (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="mr-2 text-[15px] font-medium">Restaurar e perder as mudanças?</span>
              <button
                type="button"
                autoFocus
                onClick={() => setConfirmingReset(false)}
                className="h-11 cursor-pointer rounded-full border border-field px-4 text-[15px] font-medium transition-colors hover:bg-surface"
              >
                Manter como está
              </button>
              <button
                type="button"
                onClick={() => {
                  resetMenu();
                  setConfirmingReset(false);
                  showNotice("Cardápio de exemplo restaurado.");
                }}
                className="h-11 cursor-pointer rounded-full bg-danger px-4 text-[15px] font-semibold text-page transition-opacity hover:opacity-90"
              >
                Restaurar exemplo
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="mt-4 h-11 cursor-pointer rounded-full border border-field px-4 text-[15px] font-medium transition-colors hover:bg-surface"
            >
              Restaurar exemplo
            </button>
          )}
        </div>
      </main>

      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-40 flex justify-center px-4">
        {notice && (
          <p className="flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[15px] font-medium text-page shadow-lg">
            <Check className="size-[18px]" aria-hidden="true" />
            {notice}
          </p>
        )}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="form-title"
        onClose={() => {
          setTarget(null);
          releaseHistory(FORM_DIALOG);
        }}
        // Esc passa pela mesma pergunta do X em vez de fechar direto e perder o que foi preenchido.
        onKeyDown={(event) => {
          if (event.key === "Escape" && !event.defaultPrevented) {
            event.preventDefault();
            requestClose();
          }
        }}
        // Esc com o foco fora dos campos não passa pelo onKeyDown: chega como pedido de cancelamento.
        onCancel={(event) => {
          event.preventDefault();
          requestClose();
        }}
        className="sheet fixed inset-x-0 top-auto bottom-0 m-0 mx-auto max-h-[94dvh] w-full max-w-none overflow-hidden rounded-t-3xl bg-page p-0 text-ink backdrop:bg-black/45 sm:inset-0 sm:m-auto sm:h-fit sm:max-h-[90dvh] sm:max-w-xl sm:rounded-3xl"
      >
        <div className="flex max-h-[94dvh] flex-col sm:max-h-[90dvh]">
          <header className="flex items-center justify-between border-b border-line px-5 py-3">
            <h2 id="form-title" className="text-xl font-semibold tracking-tight">
              {target?.item ? "Editar item" : "Novo item"}
            </h2>
            <button type="button" onClick={requestClose} aria-label="Fechar" className={iconButton}>
              <X className="size-5" aria-hidden="true" />
            </button>
          </header>

          {confirmingDiscard && (
            <div role="alertdialog" aria-labelledby="descartar-titulo" className="border-b border-line bg-surface px-5 py-4">
              <p id="descartar-titulo" className="text-[15px] font-medium">
                Sair sem salvar? O que você preencheu será perdido.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  autoFocus
                  onClick={() => setConfirmingDiscard(false)}
                  className="h-11 cursor-pointer rounded-full bg-accent px-4 text-[15px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
                >
                  Continuar preenchendo
                </button>
                <button
                  type="button"
                  onClick={closeForm}
                  className="h-11 cursor-pointer rounded-full border border-field px-4 text-[15px] font-medium transition-colors hover:bg-page"
                >
                  Sair sem salvar
                </button>
              </div>
            </div>
          )}

          <div data-sheet-scroll className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5">
            {target && (
              <ItemForm
                key={target.session}
                item={target.item}
                categoryId={target.categoryId}
                onDirtyChange={handleDirtyChange}
                onCancel={requestClose}
                onSaved={(message) => {
                  closeForm();
                  showNotice(message);
                }}
              />
            )}
          </div>
        </div>
      </dialog>
    </>
  );
};
