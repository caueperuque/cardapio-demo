import { ChevronDown, Clock, MapPin } from "lucide-react";
import Image from "next/image";
import { restaurant } from "@/data/restaurant";
import { OpenStatus } from "./open-status";

const Cover = ({ src, alt }: { src: string; alt: string }) => (
  // Baixa no celular, para o cardápio começar ainda na primeira tela.
  <div className="relative h-38 overflow-hidden bg-surface sm:h-56 sm:rounded-3xl lg:h-64">
    <Image src={src} alt={alt} fill priority sizes="(min-width: 1152px) 1112px, 100vw" className="object-cover" />
    {/* Escurece a base da foto para o nome ficar legível sobre qualquer imagem. */}
    <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/45 to-black/10" aria-hidden="true" />
    <div className="absolute inset-x-0 bottom-0 px-5 py-4 text-white sm:p-8">
      <p className="text-[13px] font-medium text-white/85 sm:text-[15px]">{restaurant.kind}</p>
      <h1 className="display mt-1 text-[34px] sm:text-[56px]">{restaurant.name}</h1>
      <p className="mt-1.5 text-[15px] leading-snug text-white/90 sm:text-[17px]">{restaurant.tagline}</p>
    </div>
  </div>
);

const PlainTitle = () => (
  <div className="px-5 pt-8 sm:px-0 sm:pt-12">
    <p className="text-[15px] font-medium text-accent">{restaurant.kind}</p>
    <h1 className="display mt-2 text-[40px] sm:text-[56px]">{restaurant.name}</h1>
    <p className="mt-3 text-[17px] leading-snug text-ink-soft">{restaurant.tagline}</p>
  </div>
);

export const Hero = () => (
  <section id="topo" className="mx-auto max-w-6xl sm:px-5 sm:pt-6">
    {restaurant.cover ? <Cover {...restaurant.cover} /> : <PlainTitle />}

    <div className="px-5 sm:px-0">
      {/* Endereço e horários ficam recolhidos para o cardápio aparecer logo na primeira tela. */}
      <details className="group border-b border-line">
        <summary className="flex h-13 cursor-pointer list-none items-center justify-between gap-3 text-[15px] [&::-webkit-details-marker]:hidden">
          <OpenStatus />
          <span className="flex shrink-0 items-center gap-1 font-medium text-accent">
            <span className="max-[379px]:sr-only">Informações</span>
            <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
          </span>
        </summary>

        <dl className="grid gap-5 pt-1 pb-5 text-[15px] sm:grid-cols-2">
          <div className="flex gap-3">
            <MapPin className="mt-0.5 size-[18px] shrink-0 text-ink-soft" aria-hidden="true" />
            <div>
              <dt className="font-medium">Endereço</dt>
              <dd className="mt-1 text-ink-soft">
                {restaurant.address}
                <br />
                {restaurant.city}
              </dd>
            </div>
          </div>
          <div className="flex gap-3">
            <Clock className="mt-0.5 size-[18px] shrink-0 text-ink-soft" aria-hidden="true" />
            <div>
              <dt className="font-medium">Horários</dt>
              <dd className="mt-1 text-ink-soft">
                {restaurant.hoursLabel.map(({ days, time }) => (
                  <span key={days} className="block">
                    {days}, {time}
                  </span>
                ))}
              </dd>
            </div>
          </div>
        </dl>
      </details>
    </div>
  </section>
);
