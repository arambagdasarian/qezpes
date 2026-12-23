import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Story from "@/components/Story";
import Made from "@/components/Made";
import WinterSets from "@/components/WinterSets";
import Shop from "@/components/Shop";
import Kids from "@/components/Kids";
import Footer from "@/components/Footer";
import { CartProvider, CartDrawer } from "@/components/cart";
import { LangProvider } from "@/lib/i18n";
import type { Lang } from "@/lib/lang";

export default function HomePage({ lang }: { lang: Lang }) {
  return (
    <LangProvider lang={lang}>
      <CartProvider>
        <div lang={lang}>
          <Nav />
          <main>
            <Hero lang={lang} />
            <Marquee />
            <Made />
            <WinterSets />
            <Shop lang={lang} />
            <Story lang={lang} />
            <Kids lang={lang} />
          </main>
          <Footer lang={lang} />
          <CartDrawer />
        </div>
      </CartProvider>
    </LangProvider>
  );
}
