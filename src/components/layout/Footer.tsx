import { Instagram, Facebook, Youtube, Music2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LuxButton } from "@/components/ui/LuxButton";

const COL_FORMATIONS = [
  "Prothésiste Ongulaire",
  "Cil à Cil",
  "Volume Russe",
  "Nail Art",
  "Toutes les formations",
];
const COL_INFOS = ["À propos", "Témoignages", "Conditions générales", "FAQ", "Contact"];
const COL_BOUTIQUE = ["Kits Ongles", "Kits Cils", "Matériel", "Soins & Accessoires"];

export function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-background pt-20 pb-10">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-3">
            <div className="flex items-center gap-3">
              <span className="grid place-items-center h-10 w-10 rounded-full bg-background text-foreground font-display text-xl">
                K
              </span>
              <span className="font-display text-xl">Beauty Academy</span>
            </div>
            <p className="mt-5 text-sm text-background/65 max-w-xs leading-relaxed">
              La référence des formations beauté : ongles, cils & business.
              Devenez experte, vivez de votre passion.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Music2, Youtube, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid place-items-center h-9 w-9 rounded-full border border-background/15 hover:bg-background hover:text-foreground transition"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Formations */}
          <FooterCol title="Formations" items={COL_FORMATIONS} />

          {/* Informations */}
          <FooterCol title="Informations" items={COL_INFOS} />

          {/* Boutique */}
          <FooterCol title="Boutique" items={COL_BOUTIQUE} />

          {/* Newsletter */}
          <div className="col-span-2 lg:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.24em] text-background/60">
              Rejoignez notre communauté
            </h4>
            <p className="mt-3 text-sm text-background/65">
              Conseils, nouveautés, offres exclusives.
            </p>
             <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-5 flex items-center gap-2 rounded border border-background/15 p-1 pl-5"
            >
              <input
                type="email"
                required
                placeholder="email@exemple.fr"
                className="bg-transparent flex-1 outline-none text-sm placeholder:text-background/40 py-2"
              />
              <LuxButton type="submit" variant="primary" size="lg" className="h-9 px-4 text-xs">
                Rejoindre
              </LuxButton>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-background/10 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs text-background/50">
          <p>© {new Date().getFullYear()} K Beauty Academy. Tous droits réservés.</p>
          <p>Conçu avec amour à Paris.</p>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="lg:col-span-2">
      <h4 className="text-xs uppercase tracking-[0.24em] text-background/60">
        {title}
      </h4>
      <ul className="mt-4 space-y-2.5 text-sm">
        {items.map((it) => (
          <li key={it}>
            <a href="#" className="text-background/75 hover:text-background transition-colors">
              {it}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}