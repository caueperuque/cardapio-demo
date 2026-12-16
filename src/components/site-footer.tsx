import { restaurant } from "@/data/restaurant";

export const SiteFooter = () => (
  <footer className="border-t border-line">
    <div className="mx-auto max-w-3xl px-5 py-10 text-[13px] leading-relaxed text-ink-soft">
      <p>
        {restaurant.name} é um restaurante fictício. Esta página é uma demonstração de cardápio digital feita pela{" "}
        <a
          href="https://caue-peruque.vercel.app"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-ink underline underline-offset-4"
        >
          BM Softwares
        </a>
        .
      </p>
      <p className="mt-2">Os pedidos de teste chegam no WhatsApp da BM Softwares, não em um restaurante.</p>
    </div>
  </footer>
);
