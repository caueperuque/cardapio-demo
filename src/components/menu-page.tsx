import { Hero } from "./hero";
import { Menu } from "./menu";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

type MenuPageProps = {
  /** false = cardápio só para consulta, para quem já anota o pedido na comanda. */
  ordering: boolean;
};

export const MenuPage = ({ ordering }: MenuPageProps) => (
  <>
    <SiteHeader />
    <main>
      <Hero />
      <Menu ordering={ordering} />
    </main>
    <SiteFooter ordering={ordering} />
  </>
);
