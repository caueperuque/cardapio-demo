import { Clock, MapPin } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { OpenBadge } from "./open-badge";

export const Hero = () => (
  <section id="topo" className="mx-auto max-w-3xl px-5 pt-14 pb-10 sm:pt-20 sm:pb-14">
    <p className="text-[15px] font-medium text-accent">{restaurant.kind}</p>
    <h1 className="display mt-3 text-[56px] sm:text-[80px]">{restaurant.name}</h1>
    <p className="mt-4 max-w-xl text-xl leading-snug text-ink-soft sm:text-2xl">{restaurant.tagline}</p>

    <div className="mt-6">
      <OpenBadge />
    </div>

    <dl className="mt-8 grid gap-6 border-t border-line pt-6 text-[15px] sm:grid-cols-2">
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
  </section>
);
