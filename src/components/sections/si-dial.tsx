"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/**
 * Dial de las siete unidades base del SI.
 *
 * Sin fondo propio y con el bisel transparente (solo las marcas grabadas, que
 * giran muy lento). El volumen viene de la luz fija arriba-izquierda sobre la
 * corona de colores, de la sombra proyectada y del aro dorado del núcleo.
 * Gira solo cada `STEP_MS` y en cada cambio asoma una tarjeta pequeña DEBAJO
 * del círculo. Con el cursor sobre un segmento el dial se detiene y la tarjeta
 * salta a ESE segmento (la rueda no gira, si no el cursor lo perdería); un clic
 * lo fija ~5 s.
 */

const CX = 310;
const CY = 310;
const R_OUT_A = 282; // anillo exterior (nombres)
const R_OUT_B = 206;
const R_IN_A = 200; // anillo interior (símbolos)
const R_IN_B = 128;
const GAP = 1.1; // grados de separación entre segmentos

const STEP_MS = 4600; // tiempo por unidad
const HOLD_MS = 5000; // pausa tras un clic
const TICK_MS = 250; // resolución del reloj interno
const CARD_MS = 3800; // cuánto queda visible la tarjeta tras cada cambio

type Unit = {
  sym: string;
  name: string;
  mag: string;
  /** Etiqueta corta para el núcleo del dial (donde no cabe la magnitud larga). */
  magShort?: string;
  color: string;
  /** Tinta o tiza, según qué se lea mejor sobre `color`. */
  on: string;
  kSym: string;
  kVal: string;
  kUnit: string;
  kName: string;
  lab: string;
};

const CHALK = "#FFFFFF";
const INK = "#12100A";

const UNITS: Unit[] = [
  {
    sym: "kg",
    name: "Kilogramo",
    mag: "Masa",
    color: "#D1003F",
    on: CHALK,
    kSym: "h",
    kVal: "6.626 070 15 × 10⁻³⁴",
    kUnit: "J·s",
    kName: "Constante de Planck",
    lab: "Balanzas, pesas patrón y celdas de carga.",
  },
  {
    sym: "m",
    name: "Metro",
    mag: "Longitud",
    color: "#FF6A00",
    on: INK,
    kSym: "c",
    kVal: "299 792 458",
    kUnit: "m/s",
    kName: "Velocidad de la luz",
    lab: "Vernier, micrómetros y bloques patrón.",
  },
  {
    sym: "s",
    name: "Segundo",
    mag: "Tiempo",
    color: "#FFC300",
    on: INK,
    kSym: "Δν(Cs)",
    kVal: "9 192 631 770",
    kUnit: "Hz",
    kName: "Cesio-133",
    lab: "Cronómetros, temporizadores y tacómetros.",
  },
  {
    sym: "A",
    name: "Ampere",
    mag: "Corriente eléctrica",
    magShort: "Corriente",
    color: "#00B84D",
    on: INK,
    kSym: "e",
    kVal: "1.602 176 634 × 10⁻¹⁹",
    kUnit: "C",
    kName: "Carga elemental",
    lab: "Multímetros, pinzas y calibradores.",
  },
  {
    sym: "K",
    name: "Kelvin",
    mag: "Temperatura",
    color: "#00A6E0",
    on: INK,
    kSym: "k",
    kVal: "1.380 649 × 10⁻²³",
    kUnit: "J/K",
    kName: "Constante de Boltzmann",
    lab: "Termómetros, termopares y cámaras.",
  },
  {
    sym: "mol",
    name: "Mol",
    mag: "Cantidad de sustancia",
    magShort: "Sustancia",
    color: "#C000AB",
    on: CHALK,
    kSym: "N(A)",
    kVal: "6.022 140 76 × 10²³",
    kUnit: "mol⁻¹",
    kName: "Constante de Avogadro",
    lab: "Materiales de referencia y medidores de pH.",
  },
  {
    sym: "cd",
    name: "Candela",
    mag: "Intensidad luminosa",
    magShort: "Luminosa",
    color: "#7B2BFF",
    on: CHALK,
    kSym: "K(cd)",
    kVal: "683",
    kUnit: "lm/W",
    kName: "Eficacia luminosa",
    lab: "Luxómetros y cabinas de inspección.",
  },
];

const STEP = 360 / UNITS.length;

/* ---------- geometría ---------- */
const pt = (r: number, a: number): [number, number] => {
  const t = ((a - 90) * Math.PI) / 180;
  return [CX + r * Math.cos(t), CY + r * Math.sin(t)];
};
const f = (n: number) => Math.round(n * 100) / 100;

function sector(rOut: number, rIn: number, a0: number, a1: number) {
  const [x1, y1] = pt(rOut, a0);
  const [x2, y2] = pt(rOut, a1);
  const [x3, y3] = pt(rIn, a1);
  const [x4, y4] = pt(rIn, a0);
  return (
    `M${f(x1)} ${f(y1)} A${rOut} ${rOut} 0 0 1 ${f(x2)} ${f(y2)} ` +
    `L${f(x3)} ${f(y3)} A${rIn} ${rIn} 0 0 0 ${f(x4)} ${f(y4)} Z`
  );
}
function arc(r: number, a0: number, a1: number) {
  const [x1, y1] = pt(r, a0);
  const [x2, y2] = pt(r, a1);
  return `M${f(x1)} ${f(y1)} A${r} ${r} 0 0 1 ${f(x2)} ${f(y2)}`;
}

/** Marcas grabadas del bisel (deterministas: no rompen la hidratación). */
const TICKS = Array.from({ length: 120 }, (_, i) => {
  const a = i * 3;
  const major = i % 10 === 0;
  const [x1, y1] = pt(major ? 286 : 292, a);
  const [x2, y2] = pt(305, a);
  return { x1: f(x1), y1: f(y1), x2: f(x2), y2: f(y2), major, i };
});

/** Segmentos precalculados. */
const SEGS = UNITS.map((u, i) => {
  const a0 = i * STEP - STEP / 2 + GAP;
  const a1 = i * STEP + STEP / 2 - GAP;
  const mid = i * STEP;
  const [hx, hy] = pt(1, mid);
  const [sx, sy] = pt(164, mid);
  return {
    u,
    i,
    plate: sector(R_OUT_A, R_OUT_B, a0, a1),
    ring: sector(R_IN_A, R_IN_B, a0, a1),
    arc: arc(238, a0 + 2.4, a1 - 2.4),
    hx: f((hx - CX) * 7),
    hy: f((hy - CY) * 7),
    sx: f(sx),
    sy: f(sy),
    mid: f(mid),
  };
});

export function SiDial() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [current, setCurrent] = useState(2); // arranca en Segundo
  const [hovered, setHovered] = useState<number | null>(null);
  const reduced = usePrefersReducedMotion();
  const [cardOn, setCardOn] = useState(true);

  const hoverRef = useRef(false);
  const hideRef = useRef<number | undefined>(undefined);
  const dueRef = useRef(0);
  const digitsRef = useRef<HTMLSpanElement>(null);

  // La lectura sigue al cursor; si no hay cursor encima, va la unidad activa.
  const shown = hovered ?? current;
  const u = UNITS[shown];

  /* ---- la tarjeta asoma en cada cambio y se retira sola ----
     Se dispara desde los eventos (reloj, cursor, clic) y NO sincronizando
     estado dentro de un efecto, que provoca renders en cascada. */
  const showCard = useCallback((persist: boolean) => {
    setCardOn(true);
    window.clearTimeout(hideRef.current);
    if (!persist) {
      hideRef.current = window.setTimeout(() => setCardOn(false), CARD_MS);
    }
  }, []);

  // Primera retirada + limpieza al desmontar.
  useEffect(() => {
    hideRef.current = window.setTimeout(() => setCardOn(false), CARD_MS);
    return () => window.clearTimeout(hideRef.current);
  }, []);

  /* ---- giro automático: un solo reloj que respeta las pausas ---- */
  useEffect(() => {
    if (reduced) return;
    dueRef.current = Date.now() + STEP_MS;
    const id = window.setInterval(() => {
      const now = Date.now();
      // Con el cursor encima, el dial se queda quieto.
      if (hoverRef.current) {
        dueRef.current = now + STEP_MS;
        return;
      }
      if (now >= dueRef.current) {
        setCurrent((c) => (c + 1) % UNITS.length);
        dueRef.current = now + STEP_MS;
        showCard(false);
      }
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [reduced, showCard]);

  /* ---- "asentado" de los dígitos de la constante ---- */
  useEffect(() => {
    const el = digitsRef.current;
    if (!el || reduced) return;
    const target = UNITS[shown].kVal;
    const chars = [...target];
    let locked = 0;
    const id = window.setInterval(() => {
      el.textContent = chars
        .map((c, i) =>
          i < locked || !/[0-9]/.test(c)
            ? c
            : String(Math.floor(Math.random() * 10)),
        )
        .join("");
      locked += 1.6;
      if (locked >= chars.length) {
        window.clearInterval(id);
        el.textContent = target;
      }
    }, 34);
    return () => {
      window.clearInterval(id);
      el.textContent = target;
    };
  }, [shown, reduced]);

  /** Selección manual: fija la unidad y aguanta ~5 s antes de retomar. */
  const select = useCallback(
    (i: number) => {
      setCurrent(((i % UNITS.length) + UNITS.length) % UNITS.length);
      dueRef.current = Date.now() + HOLD_MS;
      showCard(hoverRef.current);
    },
    [showCard],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      select(current + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      select(current - 1);
    }
  };

  return (
    <div className="si-dial mx-auto w-full max-w-md lg:max-w-none">
      <div
        className="si-dial__box"
        onPointerEnter={() => {
          hoverRef.current = true;
          showCard(true);
        }}
        onPointerLeave={() => {
          hoverRef.current = false;
          setHovered(null);
          showCard(false);
        }}
      >
        <svg
          viewBox="0 0 620 620"
          className="block h-auto w-full overflow-visible"
          role="group"
          aria-label="Dial de las siete unidades base del SI"
          onKeyDown={onKeyDown}
        >
          <defs>
            {/* latón pulido: brillos y sombras fijos = metal de verdad */}
            <linearGradient
              id={`${uid}-brass`}
              x1="12%"
              y1="0%"
              x2="74%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FFF6D0" />
              <stop offset="14%" stopColor="#FFD95C" />
              <stop offset="32%" stopColor="#D9A521" />
              <stop offset="48%" stopColor="#8F6A12" />
              <stop offset="63%" stopColor="#FFE68A" />
              <stop offset="82%" stopColor="#C99722" />
              <stop offset="100%" stopColor="#6E5210" />
            </linearGradient>

            {/* luz fija arriba-izquierda + sombra abajo-derecha = volumen */}
            <radialGradient id={`${uid}-gloss`} cx="30%" cy="16%" r="82%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
              <stop offset="38%" stopColor="#FFFFFF" stopOpacity="0.05" />
              <stop offset="72%" stopColor="#000000" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
            </radialGradient>

            {/* núcleo: disco del color de las tarjetas del sitio (claro en modo
                claro, oscuro en modo oscuro) para que el texto SÍ se lea */}
            <radialGradient id={`${uid}-hub`} cx="36%" cy="24%" r="84%">
              <stop offset="0%" stopColor="var(--card)" />
              <stop offset="100%" stopColor="var(--card-soft)" />
            </radialGradient>
          </defs>

          {/* rueda de segmentos */}
          <g
            className="si-wheel"
            style={{ transform: `rotate(${-current * STEP}deg)` }}
          >
            {SEGS.map((s) => {
              const on = s.i === shown;
              return (
                <g
                  key={s.u.sym}
                  className="si-seg-in"
                  style={{ animationDelay: `${180 + s.i * 70}ms` }}
                >
                  <g
                    className={`si-seg${on ? " on" : ""}`}
                    style={
                      {
                        "--hx": `${s.hx}px`,
                        "--hy": `${s.hy}px`,
                        "--si-c": s.u.color,
                        "--si-on": s.u.on,
                      } as React.CSSProperties
                    }
                    tabIndex={0}
                    role="button"
                    aria-pressed={on}
                    aria-label={`${s.u.name}, unidad de ${s.u.mag.toLowerCase()}`}
                    onClick={() => select(s.i)}
                    onPointerEnter={() => {
                      setHovered(s.i);
                      showCard(true);
                    }}
                    onPointerLeave={() => {
                      setHovered(null);
                      showCard(false);
                    }}
                    onFocus={() => {
                      hoverRef.current = true;
                      setHovered(s.i);
                      showCard(true);
                    }}
                    onBlur={() => {
                      hoverRef.current = false;
                      setHovered(null);
                      showCard(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        select(s.i);
                      }
                    }}
                  >
                    <path className="si-plate" d={s.plate} />
                    <path className="si-ring" d={s.ring} />
                    <path id={`${uid}-a${s.i}`} d={s.arc} fill="none" />
                    <text className="si-name">
                      <textPath
                        href={`#${uid}-a${s.i}`}
                        startOffset="50%"
                        textAnchor="middle"
                      >
                        {s.u.name}
                      </textPath>
                    </text>
                    <text
                      className="si-sym"
                      x={s.sx}
                      y={s.sy + 11}
                      transform={`rotate(${s.mid} ${s.sx} ${s.sy})`}
                    >
                      {s.u.sym}
                    </text>
                  </g>
                </g>
              );
            })}
          </g>

          {/* bisel transparente: solo las marcas, girando muy lento */}
          <g className="si-bezel" aria-hidden>
            {TICKS.map((t) => (
              <line
                key={t.i}
                className="si-tick"
                style={{ animationDelay: `${t.i * 3}ms` }}
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke="var(--si-brass)"
                strokeWidth={t.major ? 1.8 : 0.9}
                opacity={t.major ? 0.65 : 0.32}
              />
            ))}
          </g>

          {/* barniz: la luz fija que le da volumen a todo el disco */}
          <circle
            cx={CX}
            cy={CY}
            r="205"
            fill="none"
            stroke={`url(#${uid}-gloss)`}
            strokeWidth="154"
            style={{ pointerEvents: "none" }}
            aria-hidden
          />

          {/* índice superior */}
          <g aria-hidden>
            <path
              d="M310 24 L300 4 L320 4 Z"
              fill={`url(#${uid}-brass)`}
              stroke="rgba(0,0,0,0.45)"
              strokeWidth="1.4"
            />
            <rect
              x="308.6"
              y="24"
              width="2.8"
              height="22"
              rx="1.4"
              fill={`url(#${uid}-brass)`}
              stroke="rgba(0,0,0,0.35)"
              strokeWidth="1"
            />
          </g>

          {/* núcleo */}
          <g className="si-hub" aria-hidden>
            <circle cx={CX} cy={CY} r="120" fill={`url(#${uid}-hub)`} />
            <circle
              cx={CX}
              cy={CY}
              r="120"
              fill="none"
              stroke={`url(#${uid}-brass)`}
              strokeWidth="5"
            />
            <circle
              cx={CX}
              cy={CY}
              r="107"
              fill="none"
              stroke="var(--si-brass)"
              strokeWidth="1.2"
              opacity="0.6"
            />
            <text className="si-hub-eyebrow" x={CX} y="270">
              S I
            </text>
            <text className="si-hub-sym" x={CX} y="328">
              {u.sym}
            </text>
            <text className="si-hub-mag" x={CX} y="357">
              {u.magShort ?? u.mag}
            </text>
          </g>
        </svg>

        {/* Tarjeta de lectura: pequeña y DEBAJO del círculo, nunca encima. */}
        <div
          className={`si-card${cardOn ? " is-on" : ""}`}
          style={{ "--si-c": u.color } as React.CSSProperties}
        >
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-display text-[0.95rem] font-bold leading-none text-foreground">
              {u.name}
              <span className="ml-1.5 font-mono text-xs font-medium text-foreground/60">
                {u.sym}
              </span>
            </p>
            <span className="font-mono text-[9px] tracking-[0.12em] text-foreground/45">
              {String(shown + 1).padStart(2, "0")}/07
            </span>
          </div>

          <p className="mt-1.5 font-mono text-[0.72rem] font-medium leading-snug tabular-nums text-foreground [overflow-wrap:anywhere]">
            <span className="text-accent-ink">{u.kSym}</span> ={" "}
            <span ref={digitsRef}>{u.kVal}</span>{" "}
            <span className="text-foreground/55">{u.kUnit}</span>
          </p>

          <p className="mt-1 text-[0.68rem] leading-snug text-foreground/70">
            <span className="font-semibold text-foreground">Calibramos</span>{" "}
            {u.lab}
          </p>
        </div>
      </div>
    </div>
  );
}
