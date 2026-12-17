import { restaurant } from "@/data/restaurant";
import { LangSwitch } from "./lang-switch";
import { ThemeToggle } from "./theme-toggle";

export const SiteHeader = () => (
  <header className="bar sticky top-0 z-30 border-b border-line/60">
    <div className="mx-auto flex h-13 max-w-6xl items-center justify-between px-5">
      <a href="#topo" className="-mx-2 flex h-11 items-center px-2 text-[17px] font-semibold tracking-tight">
        {restaurant.name}
      </a>
      <div className="flex items-center gap-1">
        <LangSwitch />
        <ThemeToggle />
      </div>
    </div>
  </header>
);
