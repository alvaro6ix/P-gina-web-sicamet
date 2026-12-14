"use client";

import { type ComponentType, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  FileCheck2,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { site, whatsappUrl } from "@/lib/content";
import { CHAT_MAX_CHARS } from "@/lib/chat-limits";
import { cn } from "@/lib/utils";
import { WhatsappGlyph } from "@/components/ui/whatsapp-glyph";

type ChatAction = {
  type: "whatsapp" | "maps" | "call" | "email" | "certificados" | "pagina";
  label: string;
  href: string;
};

type Msg = { role: "user" | "model"; text: string; actions?: ChatAction[] };

const ACTION_ICON: Record<
  ChatAction["type"],
  ComponentType<{ className?: string }>
> = {
  whatsapp: WhatsappGlyph,
  maps: MapPin,
  call: Phone,
  email: Mail,
  certificados: FileCheck2,
  pagina: ArrowRight,
};

const SUGGESTIONS = [
  "¿Qué magnitudes calibran?",
  "¿Hacen calibración en sitio?",
  "Quiero una cotización",
];

const GREETING: Msg = {
  role: "model",
  text: `¡Hola! 👋 Soy el asistente de ${site.name}. ¿En qué puedo ayudarte con calibración o metrología?`,
  actions: [
    {
      type: "whatsapp",
      label: "Escribir por WhatsApp",
      href: whatsappUrl(
        "Hola, vengo del sitio de SICAMET y me gustaría más información.",
      ),
    },
    { type: "email", label: "Enviar correo", href: `mailto:${site.email}` },
  ],
};

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  /**
   * Manejo de foco del panel. Sin esto, quien navega con teclado abria el chat
   * y el foco se quedaba en el boton flotante: habia que tabular por TODA la
   * pagina para llegar al campo de texto, y al cerrar el panel el foco caia al
   * <body> (el lector de pantalla anunciaba "documento en blanco").
   */
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      inputRef.current?.focus();
      return;
    }
    // Primera carga: nadie lo ha abierto, así que no se toca el foco.
    if (!wasOpen.current) return;
    // Al cerrar solo devolvemos el foco si el chat lo tenia; si el usuario ya
    // se movio a otra parte de la pagina, no se lo arrebatamos.
    const el = document.activeElement;
    // (El campo sigue montado mientras dura la animación de salida.)
    if (!el || el === document.body || el === inputRef.current) {
      launcherRef.current?.focus();
    }
  }, [open]);

  // Escape cierra el chat, como cualquier dialogo.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;

    const next = [...messages, { role: "user", text: content } as Msg];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: content,
          // Historial PREVIO (sin el saludo ni el mensaje actual: la API
          // reenvía `message` por su cuenta). Debe terminar en turno "model".
          history: messages.filter((m) => m !== GREETING),
        }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        {
          role: "model",
          text:
            data.reply ||
            data.error ||
            "Lo siento, ocurrió un problema. Llámanos al " + site.phones[0],
          actions: data.reply ? (data.actions as ChatAction[]) : undefined,
        },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "model",
          text: `Hubo un error de conexión. Escríbenos por WhatsApp o al ${site.phones[0]}.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Botón lanzador: loader gooey + robot blanco */}
      <motion.button
        ref={launcherRef}
        type="button"
        aria-label={
          open ? "Cerrar asistente virtual" : "Abrir asistente virtual"
        }
        aria-expanded={open}
        aria-controls="panel-chat"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 h-16 w-16 rounded-full"
      >
        {/* Orbe IA giratorio con glow */}
        <span className="bot-gen-loader" aria-hidden>
          <span className="bot-gen-spin" />
        </span>

        {/* icono robot blanco encima */}
        <span className="absolute inset-0 z-10 grid place-items-center text-white">
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span
                key="x"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
              >
                <X className="h-6 w-6 drop-shadow" />
              </motion.span>
            ) : (
              <motion.span
                key="bot"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
              >
                <Bot className="h-7 w-7 drop-shadow" />
              </motion.span>
            )}
          </AnimatePresence>
        </span>
      </motion.button>

      {/* Panel del chat */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="panel-chat"
            role="dialog"
            aria-label="Asistente virtual de SICAMET"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="glass fixed bottom-24 right-6 z-50 flex h-[min(560px,75vh)] w-[min(380px,calc(100vw-3rem))] flex-col overflow-hidden rounded-3xl border border-border shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-border bg-brand-soft p-4">
              <div
                aria-hidden
                className="relative grid h-10 w-10 place-items-center rounded-full bg-brand text-white"
              >
                <Bot className="h-5 w-5" />
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card bg-green-400" />
              </div>
              <div>
                <p className="text-sm font-semibold">Asistente de SICAMET</p>
                <p className="text-xs text-muted">En línea</p>
              </div>
              <Sparkles className="ml-auto h-4 w-4 text-brand" aria-hidden />
            </div>

            {/* Mensajes — data-lenis-prevent: que el smooth-scroll global
                no capture la rueda del mouse dentro del chat */}
            {/* aria-live: sin esto el lector de pantalla no anunciaba NADA de
                lo que respondia el bot; el usuario escribia y no se enteraba de
                que habia llegado una respuesta. `polite` espera a que termine
                de hablar en vez de interrumpir. */}
            <div
              ref={scrollRef}
              data-lenis-prevent
              role="log"
              aria-live="polite"
              aria-label="Conversación"
              tabIndex={0}
              className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4"
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex",
                    m.role === "user" ? "justify-end" : "justify-start",
                  )}
                >
                  <div
                    className={cn(
                      "flex max-w-[85%] flex-col gap-2.5 rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                      m.role === "user"
                        ? "rounded-br-sm bg-brand text-white"
                        : "rounded-bl-sm bg-card text-foreground ring-1 ring-border",
                    )}
                  >
                    <span className="whitespace-pre-line">{m.text}</span>
                    {m.actions && m.actions.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-0.5">
                        {m.actions.map((a) => {
                          const Icon = ACTION_ICON[a.type];
                          return (
                            <a
                              key={a.type}
                              href={a.href}
                              {...(a.type === "pagina"
                                ? {}
                                : { target: "_blank", rel: "noopener noreferrer" })}
                              className={cn(
                                "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                                a.type === "whatsapp"
                                  ? "bg-green-500 text-white hover:bg-green-600"
                                  : "bg-brand text-white hover:bg-brand/90",
                              )}
                            >
                              <Icon className="h-3.5 w-3.5" />
                              {a.label}
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <span className="sr-only-text">Escribiendo respuesta…</span>
                  <div
                    aria-hidden
                    className="flex gap-1 rounded-2xl rounded-bl-sm bg-card px-4 py-3 ring-1 ring-border"
                  >
                    {[0, 1, 2].map((d) => (
                      <span
                        key={d}
                        className="h-2 w-2 animate-bounce rounded-full bg-muted"
                        style={{ animationDelay: `${d * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {messages.length === 1 && !loading && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs text-muted transition-colors hover:border-brand hover:text-brand"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-border p-3"
            >
              {/* Un placeholder NO es una etiqueta: desaparece al escribir y
                  varios lectores de pantalla no lo anuncian. */}
              <label htmlFor="chat-input" className="sr-only-text">
                Escribe tu mensaje para el asistente
              </label>
              <input
                id="chat-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Escribe tu mensaje…"
                maxLength={CHAT_MAX_CHARS}
                autoComplete="off"
                className="flex-1 rounded-full border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-brand"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Enviar mensaje"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-white transition-transform hover:scale-105 disabled:opacity-40"
              >
                <Send className="h-4 w-4" aria-hidden />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
