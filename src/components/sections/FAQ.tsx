import { Plus } from "lucide-react";
import { FAQ as QUESTIONS, WHATSAPP_URL } from "@/config/site";
import { WhatsAppIcon } from "@/components/brand";
import SectionHeading from "@/components/SectionHeading";

// Acordeón con <details>: abre y cierra sin JavaScript
export default function FAQ() {
  return (
    <section id="preguntas" className="section-padding">
      <div className="container-custom grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Preguntas"
            title="Lo que todos nos preguntan"
            description="Y si tu duda no está acá, escribinos: te respondemos en el día."
            className="mb-8"
          />
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-secondary text-white font-semibold hover:bg-secondary/90 transition-colors"
          >
            <WhatsAppIcon className="w-5 h-5 text-whatsapp" />
            Hacer otra pregunta
          </a>
        </div>

        <div className="divide-y rounded-2xl bg-card ring-1 ring-border shadow-sm">
          {QUESTIONS.map((item) => (
            <details key={item.question} className="group px-5 sm:px-7 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none font-semibold text-lg">
                {item.question}
                <span className="flex items-center justify-center w-8 h-8 shrink-0 rounded-full bg-accent text-primary transition-transform duration-300 group-open:rotate-45">
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </span>
              </summary>
              <p className="pb-5 -mt-1 pr-12 text-muted-foreground leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
