"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { Link2, Mail, Phone } from "lucide-react";

import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/**
 * Diagrama del proceso de atención a quejas (ISO 17025).
 *
 * Es un diagrama de flujo de verdad: cada figura significa algo (terminal,
 * proceso, decisión, notificación) y las dos ramas de "No" viajan por carriles
 * propios, como en un flujograma normalizado.
 *
 * Recorre las etapas SOLO, sin obligar a hacer clic ni a desplazar: avanza cada
 * `STEP_MS`, el camino se va dibujando y el detalle de abajo cambia con él.
 * El cursor encima lo detiene; un clic fija esa etapa unos segundos. NO se
 * secuestra el scroll (la versión anterior lo hacía y provocaba saltos).
 *
 * Todo vive en UNA sola tarjeta: el flujograma arriba y el detalle de la etapa
 * dentro del mismo marco, no en una tarjeta aparte (ocupaba el doble).
 *
 * RESPONSIVE: siempre horizontal, con un ancho mínimo que mantiene las figuras
 * y el texto legibles. En pantallas angostas el carril se desplaza SOLO hasta
 * la etapa activa, como una cámara recorriendo el flujograma: el cliente no
 * tiene que arrastrar nada.
 */

type Shape = "terminal" | "process" | "decision" | "note";

interface FlowNode {
  id: string;
  label: string;
  shape: Shape;
  color: string;
  kicker: string;
  desc: string;
  channels?: string[];
  branches?: { label: string; tone: "yes" | "no"; text: string }[];
}

const BLUE = "#1456c9";
const TEAL = "#0d9488";
const AMBER = "#d97706";
const GREEN = "#16a34a";
const GRAY = "#94a3b8";

const NODES: FlowNode[] = [
  {
    id: "cliente",
    label: "Cliente",
    shape: "terminal",
    color: BLUE,
    kicker: "Inicio del proceso",
    desc: "El cliente notifica su queja o reclamo por uno de tres canales.",
    channels: ["URL", "Teléfono", "E-mail"],
  },
  {
    id: "registro",
    label: "Registro",
    shape: "process",
    color: BLUE,
    kicker: "Paso 1 · Ruta principal",
    desc: "El área de Atención a Clientes registra formalmente la solicitud.",
  },
  {
    id: "validacion",
    label: "¿Procede?",
    shape: "decision",
    color: AMBER,
    kicker: "Decisión · Validación",
    desc: "Se evalúa si la queja procede. Aquí el flujo se bifurca.",
    branches: [
      {
        label: "Sí procede",
        tone: "yes",
        text: "Pasa a Investigación para un análisis a fondo.",
      },
      {
        label: "No procede",
        tone: "no",
        text: "Salta directo a Notificación, sin abrir investigación.",
      },
    ],
  },
  {
    id: "investigacion",
    label: "Investigación",
    shape: "process",
    color: BLUE,
    kicker: "Paso 2 · Ruta principal",
    desc: "Si procede, se analiza el caso a fondo para determinar su causa.",
  },
  {
    id: "atencion",
    label: "Atención",
    shape: "process",
    color: BLUE,
    kicker: "Paso 3 · Ruta principal",
    desc: "Se genera el documento con la resolución y las acciones tomadas.",
  },
  {
    id: "notificacion",
    label: "Notificación",
    shape: "note",
    color: TEAL,
    kicker: "Salida al cliente",
    desc: "Recibe la resolución del paso anterior y también la rama «No procede»; informa al cliente lo resuelto.",
  },
  {
    id: "resolucion",
    label: "¿Conforme?",
    shape: "decision",
    color: AMBER,
    kicker: "Decisión · Conformidad",
    desc: "Se verifica la conformidad del cliente con la atención recibida.",
    branches: [
      {
        label: "Sí, conforme",
        tone: "yes",
        text: "Se procede al cierre: caso concluido.",
      },
      {
        label: "No conforme",
        tone: "no",
        text: "El caso se devuelve al inicio para volver a tratarlo.",
      },
    ],
  },
  {
    id: "cierre",
    label: "Cierre",
    shape: "terminal",
    color: GREEN,
    kicker: "Fin del proceso",
    desc: "Caso concluido satisfactoriamente y documentado.",
  },
];

const N = NODES.length;
const I_VALIDACION = 2;
const I_NOTIFICACION = 5;
const I_RESOLUCION = 6;

const STEP_MS = 4200; // cuánto dura cada etapa
const HOLD_MS = 7000; // pausa tras un clic
const TICK_MS = 250;

/* ---------- geometría (mitades de cada figura) ---------- */
const HALF: Record<Shape, { x: number; y: number }> = {
  terminal: { x: 66, y: 24 },
  process: { x: 70, y: 26 },
  decision: { x: 72, y: 37 },
  note: { x: 70, y: 25 },
};

const PITCH = 156; // separación entre figuras
const CY = 132; // eje de la fila principal
const LANE_NO = 232; // carril de la rama «No procede»
const LANE_BACK = 34; // carril del lazo «No conforme»
const VB_W = 76 + (N - 1) * PITCH + 76;
const VB_H = 266;
const POS = NODES.map((_, i) => ({ cx: 76 + i * PITCH, cy: CY }));

/** Glifos de la leyenda: la misma figura que usa el diagrama, en miniatura. */
const LEGEND = [
  {
    txt: "Inicio / fin",
    col: BLUE,
    glyph: "M9 4 H29 A7 7 0 0 1 29 18 H9 A7 7 0 0 1 9 4 Z",
  },
  {
    txt: "Proceso",
    col: BLUE,
    glyph:
      "M5 4 H33 A2 2 0 0 1 35 6 V16 A2 2 0 0 1 33 18 H5 A2 2 0 0 1 3 16 V6 A2 2 0 0 1 5 4 Z",
  },
  { txt: "Decisión", col: AMBER, glyph: "M19 3 L35 11 L19 19 L3 11 Z" },
  { txt: "Notificación", col: TEAL, glyph: "M8 4 H36 L30 18 H2 Z" },
] as const;

const CHANNEL_ICON: Record<string, typeof Link2> = {
  URL: Link2,
  Teléfono: Phone,
  "E-mail": Mail,
};

/** Figura de cada nodo, centrada en (cx, cy). */
function shapePath(shape: Shape, cx: number, cy: number) {
  const h = HALF[shape];
  switch (shape) {
    case "decision":
      return `M ${cx} ${cy - h.y} L ${cx + h.x} ${cy} L ${cx} ${cy + h.y} L ${cx - h.x} ${cy} Z`;
    case "note": {
      // paralelogramo: convención de "documento / salida"
      const s = 12;
      return `M ${cx - h.x + s} ${cy - h.y} L ${cx + h.x} ${cy - h.y} L ${cx + h.x - s} ${cy + h.y} L ${cx - h.x} ${cy + h.y} Z`;
    }
    case "terminal": {
      const r = h.y;
      return `M ${cx - h.x + r} ${cy - h.y} H ${cx + h.x - r} A ${r} ${r} 0 0 1 ${cx + h.x - r} ${cy + h.y} H ${cx - h.x + r} A ${r} ${r} 0 0 1 ${cx - h.x + r} ${cy - h.y} Z`;
    }
    default: {
      const r = 8;
      return `M ${cx - h.x + r} ${cy - h.y} H ${cx + h.x - r} A ${r} ${r} 0 0 1 ${cx + h.x} ${cy - h.y + r} V ${cy + h.y - r} A ${r} ${r} 0 0 1 ${cx + h.x - r} ${cy + h.y} H ${cx - h.x + r} A ${r} ${r} 0 0 1 ${cx - h.x} ${cy + h.y - r} V ${cy - h.y + r} A ${r} ${r} 0 0 1 ${cx - h.x + r} ${cy - h.y} Z`;
    }
  }
}

export function ComplaintFlow() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const reduced = usePrefersReducedMotion();

  const [active, setActive] = useState(0);
  const hoverRef = useRef(false);
  const dueRef = useRef(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const node = NODES[active];

  /** Tramo de la ruta principal entre dos figuras consecutivas. */
  const mainEdge = useCallback((i: number) => {
    const a = POS[i];
    const b = POS[i + 1];
    return `M ${a.cx + HALF[NODES[i].shape].x} ${a.cy} H ${b.cx - HALF[NODES[i + 1].shape].x}`;
  }, []);

  /** Rama «No procede»: ¿Procede? → Notificación, por el carril de abajo. */
  const edgeNo = useMemo(() => {
    const a = POS[I_VALIDACION];
    const b = POS[I_NOTIFICACION];
    return `M ${a.cx} ${a.cy + HALF.decision.y} V ${LANE_NO} H ${b.cx} V ${b.cy + HALF.note.y}`;
  }, []);

  /** Lazo «No conforme»: ¿Conforme? → Cliente, por el carril de arriba. */
  const edgeBack = useMemo(() => {
    const a = POS[I_RESOLUCION];
    const b = POS[0];
    return `M ${a.cx} ${a.cy - HALF.decision.y} V ${LANE_BACK} H ${b.cx} V ${b.cy - HALF.terminal.y}`;
  }, []);

  /* ---------- avance automático ---------- */
  useEffect(() => {
    if (reduced) return;
    dueRef.current = Date.now() + STEP_MS;
    const id = window.setInterval(() => {
      const now = Date.now();
      if (hoverRef.current) {
        dueRef.current = now + STEP_MS;
        return;
      }
      if (now >= dueRef.current) {
        setActive((c) => (c + 1) % N);
        dueRef.current = now + STEP_MS;
      }
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [reduced]);

  /** Clic en una figura: la fija unos segundos. NO mueve el scroll. */
  const select = useCallback((i: number) => {
    setActive(i);
    dueRef.current = Date.now() + HOLD_MS;
  }, []);

  /* ---------- acerca la etapa activa a la vista si el carril desborda ---------- */
  useEffect(() => {
    const el = trackRef.current;
    if (!el || reduced) return;
    const target = el.querySelector<SVGGElement>(`[data-i="${active}"]`);
    if (!target || el.scrollWidth <= el.clientWidth) return;
    const box = target.getBoundingClientRect();
    const wrap = el.getBoundingClientRect();
    el.scrollTo({
      left:
        el.scrollLeft + (box.left - wrap.left) - wrap.width / 2 + box.width / 2,
      behavior: "smooth",
    });
  }, [active, reduced]);

  return (
    <div
      onPointerEnter={() => (hoverRef.current = true)}
      onPointerLeave={() => (hoverRef.current = false)}
      className="overflow-hidden rounded-[1.75rem] border border-border bg-card/40"
    >
      {/* ---------- flujograma ---------- */}
      <div
        ref={trackRef}
        className="fl-track overflow-x-auto px-3 pt-3 sm:px-5 sm:pt-4"
      >
        <svg
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          className="fl-svg block h-auto w-full"
          role="group"
          aria-label="Diagrama de flujo del proceso de atención a quejas"
        >
          <defs>
            <marker
              id={`${uid}-ah`}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="context-stroke" />
            </marker>
          </defs>

          {/* ruta principal */}
          {NODES.slice(0, -1).map((n, i) => (
            <path
              key={`e${n.id}`}
              className={`fl-edge${i === active - 1 ? " is-on" : ""}`}
              d={mainEdge(i)}
              stroke={i < active ? NODES[i].color : "var(--border-strong)"}
              markerEnd={`url(#${uid}-ah)`}
            />
          ))}

          {/* ramas de «No»: punteadas y por carriles propios */}
          <path
            className={`fl-edge fl-edge--no${active === I_VALIDACION ? " is-on" : ""}`}
            d={edgeNo}
            stroke={GRAY}
            markerEnd={`url(#${uid}-ah)`}
          />
          <path
            className={`fl-edge fl-edge--no${active === I_RESOLUCION ? " is-on" : ""}`}
            d={edgeBack}
            stroke={GRAY}
            markerEnd={`url(#${uid}-ah)`}
          />

          <text
            className="fl-branch"
            x={POS[I_VALIDACION].cx + 8}
            y={LANE_NO - 8}
          >
            No procede
          </text>
          <text
            className="fl-branch"
            x={POS[I_RESOLUCION].cx + 8}
            y={LANE_BACK - 8}
          >
            No conforme
          </text>
          <text className="fl-branch" x={POS[I_VALIDACION].cx + 80} y={CY - 10}>
            Sí
          </text>

          {/* figuras */}
          {NODES.map((n, i) => {
            const p = POS[i];
            const on = i === active;
            const done = i < active;
            return (
              <g
                key={n.id}
                data-i={i}
                className={`fl-node${on ? " is-on" : ""}`}
                tabIndex={0}
                role="button"
                aria-pressed={on}
                aria-label={`${n.label}. ${n.kicker}`}
                onClick={() => select(i)}
                onFocus={() => (hoverRef.current = true)}
                onBlur={() => (hoverRef.current = false)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    select(i);
                  }
                }}
                style={{ ["--fl-c" as string]: n.color }}
              >
                <path
                  className="fl-shape"
                  d={shapePath(n.shape, p.cx, p.cy)}
                  fill={on ? n.color : "var(--card)"}
                  stroke={on || done ? n.color : "var(--border-strong)"}
                />
                <text
                  className="fl-label"
                  x={p.cx}
                  y={p.cy + 5}
                  fill={on ? "#fff" : done ? n.color : "var(--muted)"}
                >
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* ---------- detalle de la etapa, DENTRO del mismo marco ----------
          `min-h` fijo para que el bloque no salte al cambiar de etapa. */}
      <div
        className="border-t-2 px-4 py-3.5 sm:px-5 sm:py-4"
        style={{ borderTopColor: node.color }}
      >
        <div key={node.id} className="cf-detail min-h-[132px] sm:min-h-[96px]">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <h3 className="font-display text-base font-bold sm:text-lg">
              {node.label}
            </h3>
            <p
              className="text-[0.66rem] font-semibold uppercase tracking-[0.14em]"
              style={{ color: node.color }}
            >
              {node.kicker}
            </p>
            <p className="ml-auto font-mono text-[0.66rem] text-muted">
              {String(active + 1).padStart(2, "0")}/{String(N).padStart(2, "0")}
            </p>
          </div>

          <p className="mt-1 max-w-3xl text-[0.82rem] leading-relaxed text-muted">
            {node.desc}
          </p>

          {node.channels && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {node.channels.map((c) => {
                const CIcon = CHANNEL_ICON[c] ?? Link2;
                return (
                  <span
                    key={c}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/60 px-2.5 py-1 text-[0.7rem] font-medium"
                  >
                    <CIcon className="h-3 w-3 text-brand" />
                    {c}
                  </span>
                );
              })}
            </div>
          )}

          {node.branches && (
            <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
              {node.branches.map((b) => (
                <p
                  key={b.label}
                  className="rounded-lg border border-border bg-background/60 px-2.5 py-1.5 text-[0.72rem] leading-snug text-muted"
                  style={{
                    borderLeftWidth: 3,
                    borderLeftColor: b.tone === "yes" ? GREEN : GRAY,
                  }}
                >
                  <span
                    className="font-semibold"
                    style={{ color: b.tone === "yes" ? GREEN : "#64748b" }}
                  >
                    {b.label}:
                  </span>{" "}
                  {b.text}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* leyenda: qué significa cada figura del flujograma */}
        <div className="mt-2.5 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 border-t border-border pt-2.5 text-[0.66rem] text-muted">
          {LEGEND.map(({ txt, col, glyph }) => (
            <span key={txt} className="inline-flex items-center gap-1.5">
              <svg viewBox="0 0 38 22" className="h-3 w-6 shrink-0" aria-hidden>
                <g fill="none" stroke={col} strokeWidth="2.5">
                  <path d={glyph} />
                </g>
              </svg>
              {txt}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
