import Link from "next/link";
import { restaurant } from "@/data/restaurant";

const linkClass = "inline-block py-3 font-medium text-ink underline underline-offset-4";

export const SiteFooter = ({ ordering }: { ordering: boolean }) => (
  <footer className="border-t border-line">
    <div className="mx-auto max-w-6xl px-5 py-8 text-[13px] leading-relaxed text-ink-soft">
      <p>
        {restaurant.name} é um restaurante fictício. Esta página é uma demonstração de cardápio digital feita pela{" "}
        <a href="https://caue-peruque.vercel.app" target="_blank" rel="noreferrer" className={linkClass}>
          BM Softwares
        </a>
        .
      </p>
      {ordering ? (
        <p>
          Os pedidos de teste chegam no WhatsApp da BM Softwares, não em um restaurante. A casa já tem comanda ou
          garçom?{" "}
          <Link href="/consulta" className={linkClass}>
            Ver a versão só para consulta
          </Link>
        </p>
      ) : (
        <p>
          Esta é a versão só para consulta: o cliente vê fotos e preços e pede ao garçom.{" "}
          <Link href="/" className={linkClass}>
            Ver a versão com pedido pelo WhatsApp
          </Link>
        </p>
      )}
    </div>
  </footer>
);
