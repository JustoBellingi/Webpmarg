import Image from "next/image";
import { ArrowRight, ArrowUpRight, Images, MapPin, MessageCircle, Smartphone } from "lucide-react";
import { CABIN_FEATURES, PROJECTS, WHATSAPP_NUMBER } from "@/config/site";
import { WhatsAppIcon } from "@/components/brand";
import SectionHeading from "@/components/SectionHeading";

type Project = (typeof PROJECTS)[number];

const FEATURE_ICONS = {
  images: Images,
  message: MessageCircle,
  map: MapPin,
  phone: Smartphone,
};

const CABINS_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hola! Tengo cabañas y quiero una web para recibir reservas directas."
)}`;

function domainOf(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}

export default function Portfolio() {
  const cabins = PROJECTS.filter((p) => p.cabin);
  const others = PROJECTS.filter((p) => !p.cabin);

  return (
    <section id="trabajos" className="section-padding bg-card border-y">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Trabajos"
          title="Webs que ya están trabajando para sus dueños"
          description="Todas están online: entrá y miralas como las ve un cliente."
        />

        <CabinsShowcase cabins={cabins} />

        <h3 className="mt-16 sm:mt-20 mb-6 sm:mb-8 text-xl font-bold">Otros rubros</h3>

        {/* En celular es un carrusel horizontal con snap; desde sm, grilla */}
        <div className="flex sm:grid sm:grid-cols-2 gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-4 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {others.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Las cabañas juntas: muestran que tenemos experiencia en alojamiento turístico
function CabinsShowcase({ cabins }: { cabins: Project[] }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-secondary text-white shadow-2xl shadow-secondary/30">
      <div className="absolute inset-0 bg-dots [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="absolute -top-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-amber-500/15 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-40 -left-24 w-[28rem] h-[28rem] rounded-full bg-emerald-500/10 blur-3xl" aria-hidden="true" />

      <div className="relative grid lg:grid-cols-[1.15fr_1fr] gap-12 items-center px-6 pt-10 sm:px-10 sm:pt-14 lg:px-14 lg:pt-16">
        <div>
          <p className="inline-flex items-center gap-2 mb-5 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-300/20 text-sm text-amber-200">
            🏔️ Especialistas en cabañas y alojamiento
          </p>
          <h3 className="text-3xl sm:text-4xl font-extrabold leading-tight text-balance mb-5">
            {cabins.length} complejos de cabañas.{" "}
            <span className="text-white/50">Una misma idea: que te reserven directo.</span>
          </h3>
          <p className="text-white/70 text-lg leading-relaxed mb-8">
            De Caviahue a Mar del Plata, diseñamos webs para cabañas que muestran cada rincón y llevan las
            consultas directo a tu WhatsApp, sin intermediarios.
          </p>

          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-4 mb-10">
            {CABIN_FEATURES.map((feature) => {
              const Icon = FEATURE_ICONS[feature.icon];
              return (
                <li key={feature.text} className="flex gap-3 text-sm text-white/85">
                  <span className="flex items-center justify-center w-8 h-8 shrink-0 rounded-lg bg-white/10 text-amber-200">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="pt-1.5">{feature.text}</span>
                </li>
              );
            })}
          </ul>

          <a
            href={CABINS_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-foreground font-semibold shadow-xl shadow-black/30 hover:bg-white/90 transition"
          >
            <WhatsAppIcon className="w-5 h-5 text-[#1faa53]" />
            Quiero la web de mis cabañas
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>

        <FannedScreens cabins={cabins} />
      </div>

      {/* Acceso directo a cada sitio */}
      <ul className="relative grid sm:grid-cols-3 gap-px mt-12 lg:mt-16 border-t border-white/10 bg-white/10">
        {cabins.map((cabin) => (
          <li key={cabin.name} className="bg-secondary">
            <a
              href={cabin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver el sitio de ${cabin.name} (se abre en otra pestaña)`}
              className="group flex items-center gap-4 h-full px-6 py-5 sm:px-8 hover:bg-white/5 transition-colors"
            >
              <span className="relative w-14 h-14 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/15">
                <Image src={cabin.image} alt="" fill sizes="56px" className="object-cover object-left-top" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold truncate">{cabin.name}</span>
                <span className="flex items-center gap-1 text-xs text-white/55 truncate">
                  <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                  {cabin.place}
                </span>
              </span>
              <ArrowUpRight
                className="w-5 h-5 shrink-0 text-white/40 transition group-hover:text-white group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Las tres capturas en abanico, como ventanas apoyadas una sobre otra
function FannedScreens({ cabins }: { cabins: Project[] }) {
  const positions = [
    "left-0 top-6 -rotate-6 z-0",
    "left-1/2 -translate-x-1/2 top-0 z-20",
    "right-0 top-6 rotate-6 z-10",
  ];

  return (
    <div className="relative h-56 sm:h-72 lg:h-80" aria-hidden="true">
      {cabins.slice(0, 3).map((cabin, i) => (
        <div
          key={cabin.name}
          className={`absolute w-[62%] rounded-xl bg-white overflow-hidden shadow-2xl shadow-black/50 ring-1 ring-white/10 ${positions[i]}`}
        >
          <div className="flex items-center gap-1.5 px-3 py-2 border-b bg-muted">
            <span className="w-2 h-2 rounded-full bg-red-400/70" />
            <span className="w-2 h-2 rounded-full bg-amber-400/70" />
            <span className="w-2 h-2 rounded-full bg-emerald-400/70" />
            <span className="ml-2 truncate text-[10px] text-muted-foreground">{domainOf(cabin.url)}</span>
          </div>
          <div className="relative aspect-[16/10]">
            <Image src={cabin.image} alt="" fill sizes="(min-width: 1024px) 360px, 60vw" className="object-cover object-top" />
          </div>
        </div>
      ))}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver el sitio de ${project.name} (se abre en otra pestaña)`}
      className="group flex flex-col w-[82%] shrink-0 snap-center sm:w-auto rounded-2xl bg-card overflow-hidden shadow-sm ring-1 ring-border transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 hover:ring-primary/30"
    >
      {/* Barra de navegador falsa: da contexto de "esto es una web" */}
      <div className="flex items-center gap-1.5 px-4 py-2.5 border-b bg-muted" aria-hidden="true">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-3 truncate text-xs text-muted-foreground">{domainOf(project.url)}</span>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        {project.image ? (
          <Image
            src={project.image}
            alt={`Captura del sitio de ${project.name}`}
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <Cover name={project.name} colors={project.colors} />
        )}
      </div>

      <div className="flex items-center justify-between gap-4 p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">{project.category}</p>
          <h4 className="text-lg font-semibold">{project.name}</h4>
        </div>
        <span className="flex items-center justify-center w-10 h-10 shrink-0 rounded-full bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}

// Portada de reemplazo mientras no haya captura del sitio
function Cover({ name, colors }: { name: string; colors: string }) {
  return (
    <div
      className={`absolute inset-0 bg-gradient-to-br ${colors} flex items-center justify-center transition-transform duration-500 group-hover:scale-105`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-dots" />
      <span className="relative font-display text-3xl font-extrabold text-white drop-shadow-sm">{name}</span>
    </div>
  );
}
