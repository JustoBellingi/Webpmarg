// Encabezado común de las secciones: etiqueta chica, título y bajada opcional
export default function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  className = "",
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-2xl mb-10 sm:mb-14 ${className}`}>
      <p
        className={`flex items-center gap-3 mb-4 text-xs font-semibold uppercase tracking-[0.2em] ${
          dark ? "text-blue-300" : "text-primary"
        }`}
      >
        <span className={`w-8 h-px ${dark ? "bg-blue-300/60" : "bg-primary/50"}`} aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[1.1] text-balance">{title}</h2>
      {description && (
        <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-white/60" : "text-muted-foreground"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
