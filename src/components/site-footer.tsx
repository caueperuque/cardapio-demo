"use client";

import Link from "next/link";
import { restaurant } from "@/data/restaurant";
import { useText } from "@/lib/use-text";

const linkClass = "inline-block py-3 font-medium text-ink underline underline-offset-4";

export const SiteFooter = ({ ordering }: { ordering: boolean }) => {
  const { t } = useText();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-8 text-[13px] leading-relaxed text-ink-soft">
        <p>
          {t.demoNote(restaurant.name)}{" "}
          <a href="https://caue-peruque.vercel.app" target="_blank" rel="noreferrer" className={linkClass}>
            BM Softwares
          </a>
          .{" "}
          <Link href="/painel" className={linkClass}>
            {t.ownerPanel}
          </Link>
        </p>
        {ordering ? (
          <p>
            {t.demoOrders}{" "}
            <Link href="/consulta" className={linkClass}>
              {t.seeViewOnly}
            </Link>
          </p>
        ) : (
          <p>
            {t.viewOnlyNote}{" "}
            <Link href="/" className={linkClass}>
              {t.seeOrdering}
            </Link>
          </p>
        )}
      </div>
    </footer>
  );
};
