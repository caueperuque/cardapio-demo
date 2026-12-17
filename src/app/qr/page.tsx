import type { Metadata } from "next";
import Link from "next/link";
import QRCode from "qrcode";
import { PrintButton } from "@/components/print-button";
import { restaurant } from "@/data/restaurant";
import { dictionaries } from "@/lib/i18n";
import { siteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: `QR das mesas · ${restaurant.name}`,
  description: "Cartões com o QR do cardápio, prontos para imprimir e colocar nas mesas.",
  robots: { index: false, follow: false },
};

const cards = [
  { path: "/", title: "Cardápio com pedido", note: "O cliente monta o pedido e envia pelo WhatsApp." },
  { path: "/consulta", title: "Cardápio só para consulta", note: "O cliente vê fotos e preços e pede ao garçom." },
];

const Card = async ({ path, title, note }: (typeof cards)[number]) => {
  const url = new URL(path, siteUrl).toString().replace(/\/$/, "");
  // Gerado no servidor: o cartão já chega pronto, sem depender de nada no navegador.
  const svg = await QRCode.toString(url, { type: "svg", margin: 0, errorCorrectionLevel: "M" });

  return (
    <section>
      <h2 className="no-print text-[17px] font-semibold">{title}</h2>
      <p className="no-print mt-1 text-[15px] text-ink-soft">{note}</p>

      {/* Proporção A6 (105 × 148 mm): cabe quatro em uma folha A4 ou vai em um display de mesa. */}
      <div className="print-card mt-4 flex aspect-105/148 w-full max-w-80 flex-col items-center justify-between rounded-3xl border border-line bg-white px-7 py-8 text-center text-[#1d1d1f]">
        <div>
          <p className="text-[13px] font-medium text-[#6e6e73]">{restaurant.kind}</p>
          <p className="display mt-1 text-[32px]">{restaurant.name}</p>
        </div>

        <div
          className="w-4/5"
          role="img"
          aria-label={`QR code do endereço ${url}`}
          dangerouslySetInnerHTML={{ __html: svg }}
        />

        <div className="text-[15px] leading-snug font-medium">
          <p>{dictionaries.pt.scanToSee}</p>
          <p className="mt-1 font-normal text-[#6e6e73]" lang="es">
            {dictionaries.es.scanToSee}
          </p>
          <p className="font-normal text-[#6e6e73]" lang="en">
            {dictionaries.en.scanToSee}
          </p>
        </div>
      </div>
      <p className="no-print mt-3 text-[13px] break-all text-ink-soft">{url}</p>
    </section>
  );
};

export default function QrPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 pt-8 pb-20">
      <div className="no-print">
        <Link
          href="/painel"
          className="inline-flex h-11 items-center text-[15px] font-medium text-ink-soft hover:text-ink"
        >
          ← Voltar ao painel
        </Link>
        <h1 className="display mt-2 text-[32px] sm:text-[40px]">QR das mesas</h1>
        <p className="mt-2 max-w-xl text-[17px] leading-snug text-ink-soft">
          Imprima, recorte e coloque nas mesas. O cliente aponta a câmera do celular e o cardápio abre, já no idioma do
          aparelho dele.
        </p>
        <div className="mt-5">
          <PrintButton />
        </div>
      </div>

      <div className="mt-10 grid gap-10 sm:grid-cols-2 print:mt-0 print:grid-cols-2 print:gap-6">
        {cards.map((card) => (
          <Card key={card.path} {...card} />
        ))}
      </div>
    </main>
  );
}
