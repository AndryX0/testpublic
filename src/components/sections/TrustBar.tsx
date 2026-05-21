import { CreditCard, Package, Headphones, Users, PlayCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";

const ITEMS = [
  { icon: CreditCard, label: "Paiement en 3x sans frais" },
  { icon: Package, label: "Kit de démarrage inclus" },
  { icon: Headphones, label: "Support après formation" },
  { icon: Users, label: "Groupe privé d'entraide" },
  { icon: PlayCircle, label: "Accès aux replays" },
];

export function TrustBar() {
  return (
    <section className="mt-10 bg-background pb-10">
      <Container>
        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-5 rounded bg-[var(--blush)]/50 border border-foreground/[0.05] px-6 py-6">
          {ITEMS.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-3 text-sm text-foreground/80"
            >
              <span className="grid place-items-center h-9 w-9 rounded-full bg-white shadow-soft">
                <Icon className="h-4 w-4 text-[var(--rose)]" />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}