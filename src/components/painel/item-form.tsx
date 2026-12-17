"use client";

import { ImagePlus } from "lucide-react";
import { useEffect, useId, useState, type ChangeEvent } from "react";
import { Controller, useForm } from "react-hook-form";
import { restaurant, type MenuItem } from "@/data/restaurant";
import { formatPriceInput, parsePrice } from "@/lib/format";
import { resizeImage } from "@/lib/image";
import { createItemId, saveItem } from "@/lib/menu-store";
import { DishPhoto } from "../dish-photo";
import { Select } from "../ui/select";

type ItemFormProps = {
  /** Item em edição; sem ele, o formulário cadastra um novo. */
  item?: MenuItem;
  categoryId?: string;
  onSaved: (message: string) => void;
  onCancel: () => void;
  onDirtyChange: (dirty: boolean) => void;
};

type FormValues = { name: string; price: string; categoryId: string; description: string; tag: string };

const fieldClass =
  "mt-2 w-full rounded-xl border border-field bg-page px-4 py-3 text-[17px] placeholder:text-ink-soft focus-visible:border-accent focus-visible:outline-none aria-invalid:border-danger";
const errorClass = "mt-1.5 block text-[14px] font-medium text-danger";

const categoryOptions = restaurant.categories.map(({ id, name }) => ({ value: id, label: name }));

export const ItemForm = ({ item, categoryId, onSaved, onCancel, onDirtyChange }: ItemFormProps) => {
  const categoryLabelId = useId();
  const [image, setImage] = useState(item?.image);
  const [imageError, setImageError] = useState("");
  const [saveError, setSaveError] = useState("");

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<FormValues>({
    mode: "onTouched",
    defaultValues: {
      name: item?.name ?? "",
      price: item ? formatPriceInput(item.price) : "",
      categoryId: categoryId ?? restaurant.categories[0].id,
      description: item?.description ?? "",
      tag: item?.tag ?? "",
    },
  });

  const dirty = isDirty || image !== item?.image;
  useEffect(() => onDirtyChange(dirty), [dirty, onDirtyChange]);

  const handleImage = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    try {
      setImage(await resizeImage(file));
      setImageError("");
    } catch {
      setImageError("Não deu para abrir essa foto. Tente outra, em JPG ou PNG.");
    }
  };

  const onSubmit = (values: FormValues) => {
    const price = parsePrice(values.price);
    if (price === null) return;

    const saved = saveItem(
      {
        id: item?.id ?? createItemId(),
        name: values.name.trim(),
        description: values.description.trim(),
        price,
        tag: values.tag.trim() || undefined,
        image,
        // A ilustração de exemplo acompanha o item enquanto ele não tiver foto própria.
        art: item?.art,
        unavailable: item?.unavailable,
      },
      values.categoryId,
    );

    if (!saved) {
      setSaveError("Não coube no armazenamento do navegador. Remova a foto ou exclua um item e tente de novo.");
      return;
    }
    onSaved(item ? "Alterações salvas." : "Item cadastrado.");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5">
      <div className="flex items-center gap-4">
        <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl bg-media">
          <DishPhoto item={{ image, art: item?.art }} sizes="96px" />
        </div>
        <div className="min-w-0">
          <label className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-surface px-4 text-[15px] font-medium transition-colors hover:bg-line/60 has-focus-visible:outline-2 has-focus-visible:outline-accent">
            <ImagePlus className="size-[18px]" aria-hidden="true" />
            {image ? "Trocar foto" : "Enviar foto"}
            <input type="file" accept="image/*" onChange={handleImage} className="sr-only" />
          </label>
          {image && (
            <button
              type="button"
              onClick={() => setImage(undefined)}
              className="ml-1 h-11 cursor-pointer px-3 text-[15px] font-medium text-ink-soft underline-offset-4 hover:text-ink hover:underline"
            >
              Remover
            </button>
          )}
          <p className="mt-1.5 text-[13px] leading-snug text-ink-soft">
            Use foto quadrada, de 1080 × 1080 px, com o prato no centro. Pode ser tirada com o celular.
          </p>
          {imageError && <p className={errorClass}>{imageError}</p>}
        </div>
      </div>

      <label className="block text-[15px] font-medium">
        Nome do item
        <input
          type="text"
          placeholder="Ex.: Isca de tilápia"
          maxLength={60}
          aria-invalid={errors.name ? "true" : undefined}
          className={fieldClass}
          {...register("name", { validate: (value) => value.trim().length >= 2 || "Informe o nome do item." })}
        />
        {errors.name && <span className={errorClass}>{errors.name.message}</span>}
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-[15px] font-medium">
          Preço (R$)
          <input
            type="text"
            inputMode="decimal"
            placeholder="64,90"
            aria-invalid={errors.price ? "true" : undefined}
            className={fieldClass}
            {...register("price", {
              validate: (value) => (parsePrice(value) ?? 0) > 0 || "Informe o preço, como 64,90.",
            })}
          />
          {errors.price && <span className={errorClass}>{errors.price.message}</span>}
        </label>

        <div className="text-[15px] font-medium">
          <span id={categoryLabelId}>Categoria</span>
          <div className="mt-2">
            <Controller
              control={control}
              name="categoryId"
              render={({ field }) => (
                <Select
                  value={field.value}
                  onChange={field.onChange}
                  options={categoryOptions}
                  labelledBy={categoryLabelId}
                  searchable={false}
                />
              )}
            />
          </div>
        </div>
      </div>

      <label className="block text-[15px] font-medium">
        Descrição <span className="font-normal text-ink-soft">(opcional)</span>
        <textarea
          rows={2}
          maxLength={160}
          placeholder="Ingredientes, tamanho da porção, acompanhamentos"
          className={`${fieldClass} resize-none`}
          {...register("description")}
        />
      </label>

      <label className="block text-[15px] font-medium">
        Selo <span className="font-normal text-ink-soft">(opcional)</span>
        <input type="text" placeholder="Novo, Mais pedido, Serve 2" maxLength={20} className={fieldClass} {...register("tag")} />
      </label>

      {saveError && <p className={errorClass}>{saveError}</p>}

      {/* Preso ao rodapé da área rolável: salvar e cancelar ficam à vista mesmo com o teclado aberto. */}
      <div className="sticky -bottom-5 z-10 -mx-5 -mb-5 flex gap-2 border-t border-line bg-page px-5 py-3 sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="h-12 flex-1 cursor-pointer rounded-full px-6 text-[16px] font-medium text-ink-soft transition-colors hover:bg-surface hover:text-ink sm:flex-none"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="h-12 flex-[2] cursor-pointer rounded-full bg-accent px-7 text-[16px] font-semibold text-accent-ink transition-opacity hover:opacity-90 disabled:opacity-60 sm:flex-none"
        >
          {item ? "Salvar alterações" : "Cadastrar item"}
        </button>
      </div>
    </form>
  );
};
