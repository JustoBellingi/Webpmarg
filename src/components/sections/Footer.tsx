import { NAV_LINKS, SITE_DESCRIPTION, SITE_NAME, WHATSAPP_NUMBER, WHATSAPP_URL } from "@/config/site";
import { Logo, WhatsAppIcon } from "@/components/brand";

// 5492216900406 → +54 9 221 690-0406
const PHONE_LABEL = WHATSAPP_NUMBER.replace(/^(\d{2})(\d)(\d{3})(\d{3})(\d{4})$/, "+$1 $2 $3 $4-$5");

export default function Footer() {
  return (
    <footer className="bg-secondary text-white/60">
      <div className="container-custom grid gap-10 sm:grid-cols-[1.4fr_1fr_1fr] py-14">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed">{SITE_DESCRIPTION}</p>
        </div>

        <nav aria-label="Secciones">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">Secciones</p>
          <ul className="space-y-2.5 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-white transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">Contacto</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-white hover:text-whatsapp transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            {PHONE_LABEL}
          </a>
          <p className="mt-2 text-sm">Respondemos en el día.</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="container-custom py-6 text-xs text-white/40">
          &copy; {new Date().getFullYear()} {SITE_NAME} · Hecho en Argentina
        </p>
      </div>
    </footer>
  );
}
