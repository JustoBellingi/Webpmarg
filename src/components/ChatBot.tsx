"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, MessageCircle, X } from "lucide-react";
import { FAQ, WHATSAPP_NUMBER, WHATSAPP_URL } from "@/config/site";
import { WhatsAppIcon } from "@/components/brand";

// Asistente con respuestas armadas (sin IA): responde las preguntas frecuentes con botones
// y lo que el visitante escribe a mano se lo pasa a WhatsApp ya cargado

type Message = { from: "bot" | "user"; text: string };

const EXTRA_ANSWERS = [
  {
    question: "¿Qué trabajos hicieron?",
    answer:
      "Hicimos webs para tres complejos de cabañas, un hotel de montaña y una industria. Las podés ver en la sección Trabajos, todas están online.",
  },
];

const ANSWERS = [...FAQ, ...EXTRA_ANSWERS];

const GREETING: Message = {
  from: "bot",
  text: "¡Hola! 👋 Soy el asistente de WEBPMARG. Elegí una pregunta o escribí la tuya y te respondemos por WhatsApp.",
};

const TEASER_KEY = "webpmarg-chat-teaser";

function whatsAppWith(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [asked, setAsked] = useState<string[]>([]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [teaser, setTeaser] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  // Globito de "¿Tenés dudas?" una sola vez por visita
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(TEASER_KEY) === "1";
    } catch {}
    if (seen) return;
    const timer = setTimeout(() => setTeaser(true), 8000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function hideTeaser() {
    setTeaser(false);
    try {
      sessionStorage.setItem(TEASER_KEY, "1");
    } catch {}
  }

  function toggle() {
    hideTeaser();
    setOpen((o) => !o);
  }

  function ask(question: string) {
    const item = ANSWERS.find((a) => a.question === question);
    if (!item || typing) return;
    setMessages((m) => [...m, { from: "user", text: question }]);
    setAsked((a) => [...a, question]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "bot", text: item.answer }]);
    }, 700);
  }

  function sendToWhatsApp(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((m) => [
      ...m,
      { from: "user", text },
      { from: "bot", text: "¡Buenísimo! Te abrimos WhatsApp con tu mensaje para que nos llegue directo. 💬" },
    ]);
    setDraft("");
    window.open(whatsAppWith(text), "_blank", "noopener,noreferrer");
  }

  const pending = ANSWERS.filter((a) => !asked.includes(a.question));

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Asistente de WEBPMARG"
          className="fixed z-50 inset-x-3 bottom-24 sm:inset-x-auto sm:right-5 sm:w-[380px] flex flex-col max-h-[min(600px,calc(100dvh-8rem))] rounded-2xl bg-card text-foreground shadow-2xl shadow-black/30 ring-1 ring-border overflow-hidden motion-safe:animate-chat-in"
        >
          <div className="flex items-center gap-3 px-4 py-3 bg-secondary text-white">
            <span className="relative flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-primary to-indigo-500 font-display font-bold text-sm">
              W
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-secondary" />
            </span>
            <div className="leading-tight flex-1">
              <p className="font-semibold text-sm">WEBPMARG</p>
              <p className="text-xs text-white/60">Respondemos en el día</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar el asistente"
              className="flex items-center justify-center w-9 h-9 rounded-full hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-background" aria-live="polite">
            {messages.map((m, i) => (
              <p
                key={i}
                className={`max-w-[85%] w-fit px-3.5 py-2.5 text-sm leading-relaxed rounded-2xl ${
                  m.from === "bot"
                    ? "bg-card ring-1 ring-border rounded-tl-sm"
                    : "ml-auto bg-primary text-primary-foreground rounded-tr-sm"
                }`}
              >
                {m.text}
              </p>
            ))}

            {typing && (
              <div className="flex gap-1 w-14 px-3.5 py-3 rounded-2xl rounded-tl-sm bg-card ring-1 ring-border" aria-label="Escribiendo">
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50 motion-safe:animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50 motion-safe:animate-bounce [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50 motion-safe:animate-bounce [animation-delay:300ms]" />
              </div>
            )}

            {!typing && pending.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {pending.map((a) => (
                  <button
                    key={a.question}
                    type="button"
                    onClick={() => ask(a.question)}
                    className="px-3 py-1.5 rounded-full text-sm text-primary bg-accent ring-1 ring-primary/20 hover:bg-primary hover:text-primary-foreground transition-colors text-left"
                  >
                    {a.question}
                  </button>
                ))}
              </div>
            )}

            {!typing && asked.length > 0 && (
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full mt-2 px-4 py-2.5 rounded-xl bg-whatsapp text-white text-sm font-semibold hover:brightness-105 transition"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Hablar con una persona
              </a>
            )}
          </div>

          <form onSubmit={sendToWhatsApp} className="flex items-center gap-2 p-3 border-t bg-card">
            <label htmlFor="chat-input" className="sr-only">
              Escribí tu consulta
            </label>
            <input
              id="chat-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Escribí tu consulta…"
              autoComplete="off"
              className="flex-1 min-w-0 h-10 px-3.5 rounded-full bg-muted text-sm outline-none focus:ring-2 focus:ring-primary/40"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              aria-label="Enviar por WhatsApp"
              className="flex items-center justify-center w-10 h-10 shrink-0 rounded-full bg-primary text-primary-foreground disabled:opacity-40 transition-opacity"
            >
              <ArrowUp className="w-5 h-5" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      {teaser && !open && (
        <div className="fixed z-50 right-5 bottom-[calc(max(1.25rem,env(safe-area-inset-bottom))+4.5rem)] flex items-center gap-2 pl-4 pr-2 py-2 rounded-full bg-card text-sm font-medium shadow-xl ring-1 ring-border motion-safe:animate-chat-in">
          <button type="button" onClick={toggle} className="hover:text-primary transition-colors">
            ¿Tenés dudas? Preguntame 👋
          </button>
          <button
            type="button"
            onClick={hideTeaser}
            aria-label="Cerrar aviso"
            className="flex items-center justify-center w-6 h-6 rounded-full text-muted-foreground hover:bg-muted"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-label={open ? "Cerrar el asistente" : "Abrir el asistente de preguntas"}
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/40 hover:scale-105 transition-transform"
      >
        {open ? <X className="w-6 h-6" aria-hidden="true" /> : <MessageCircle className="w-7 h-7" aria-hidden="true" />}
        {!open && (
          <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 ring-2 ring-white" aria-hidden="true" />
        )}
      </button>
    </>
  );
}
