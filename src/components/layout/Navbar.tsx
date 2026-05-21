import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";
import { LuxButton } from "@/components/ui/LuxButton";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [useTopOffset, setUseTopOffset] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const scrollContainer = document.getElementById("page-scroll");
    const target = scrollContainer ?? window;

    const onScroll = () => {
      const currentScroll = target instanceof Window ? window.scrollY : target.scrollTop;
      setScrolled(currentScroll > 24);
      setUseTopOffset(currentScroll < 40);
    };

    onScroll();
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => target.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 z-40 transition-all duration-500 ease-out",
        useTopOffset ? "top-[40px]" : "top-0",
        scrolled
          ? "bg-white/75 backdrop-blur-xl border-b border-foreground/[0.06]"
          : "bg-transparent",
      )}
    >
      <Container className="flex items-center justify-between h-16 lg:h-20">
        {/* Logo */}
        <a href="#accueil" className="flex items-center gap-2.5 group">
          <span className="grid place-items-center h-9 w-9 rounded-full bg-foreground text-background font-display text-lg">
            K
          </span>
          <span className="font-display text-base tracking-wide leading-none">
            <span className="block">Beauty</span>
            <span className="block text-[10px] uppercase tracking-[0.3em] text-muted-foreground mt-0.5">
              Academy
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-foreground/75 hover:text-foreground transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-0 after:bg-[var(--rose)] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            aria-label="Recherche"
            className="hidden sm:grid place-items-center h-9 w-9 rounded-full hover:bg-foreground/[0.05] transition"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            aria-label="Panier"
            className="hidden sm:grid place-items-center h-9 w-9 rounded-full hover:bg-foreground/[0.05] transition relative"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="absolute -top-0.5 -right-0.5 grid place-items-center h-4 w-4 rounded-full bg-[var(--rose)] text-white text-[9px] font-medium">
              2
            </span>
          </button>
          <LuxButton className="hidden md:inline-flex">
            Réserver un appel
          </LuxButton>
          <button
            aria-label="Menu"
            onClick={() => setOpen(true)}
            className="lg:hidden grid place-items-center h-9 w-9 rounded-full hover:bg-foreground/[0.05] transition"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </Container>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm lg:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 z-50 h-full w-[85%] max-w-sm bg-white shadow-luxe flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between px-6 h-16 border-b border-foreground/5">
                <span className="font-display text-xl">K Beauty</span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Fermer"
                  className="grid place-items-center h-9 w-9 rounded-full hover:bg-foreground/[0.05]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex flex-col p-6 gap-1">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-2xl py-3 border-b border-foreground/5 hover:text-[var(--rose)] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-auto p-6">
                <LuxButton className="w-full">Réserver un appel</LuxButton>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}