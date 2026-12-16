import { restaurant } from "@/data/restaurant";
import { ThemeToggle } from "./theme-toggle";

export const SiteHeader = () => (
  <header className="bar sticky top-0 z-30 border-b border-line/60">
    <div className="mx-auto flex h-13 max-w-3xl items-center justify-between px-5">
      <a href="#topo" className="text-[17px] font-semibold tracking-tight">
        {restaurant.name}
      </a>
      <ThemeToggle />
    </div>
  </header>
);
