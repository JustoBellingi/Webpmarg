import { Sparkles } from "lucide-react";
import { INCLUDED } from "@/config/site";

// Cinta que corre sola con lo que incluye cada web. La lista va duplicada para que el loop no tenga salto
export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-b bg-card py-5" aria-label="Qué incluye tu web">
      <div className="absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-card to-transparent z-10" aria-hidden="true" />
      <div className="absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-card to-transparent z-10" aria-hidden="true" />

      <div className="flex w-max motion-safe:animate-marquee motion-reduce:flex-wrap motion-reduce:w-auto motion-reduce:justify-center">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className={`flex shrink-0 items-center ${copy === 1 ? "motion-reduce:hidden" : "motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-3"}`}
            aria-hidden={copy === 1}
          >
            {INCLUDED.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 px-6 font-display text-lg font-semibold text-foreground/70 whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
