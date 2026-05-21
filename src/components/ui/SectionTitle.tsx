import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

/** Reusable elegant section title with eyebrow + optional highlight word. */
export function SectionTitle({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  className,
}: Props) {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <motion.span
          variants={fadeUp}
          className="text-[11px] uppercase tracking-[0.28em] text-[var(--rose-deep)]/80"
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        variants={fadeUp}
        className="font-display text-3xl sm:text-4xl md:text-5xl leading-[1.05] text-balance max-w-3xl"
      >
        {title}
        {highlight && (
          <>
            {" "}
            <span className="italic text-[var(--rose)]">{highlight}</span>
          </>
        )}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUp}
          className="max-w-xl text-muted-foreground text-pretty"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}