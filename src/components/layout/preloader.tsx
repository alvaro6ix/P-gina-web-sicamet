"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { PRELOADER_KEY, PRELOADER_SKIP } from "./preloader-init";
import { Instrument } from "@/components/metrology/instruments";

const ORBIT = ["temperature", "pressure", "mass", "humidity", "flow"];

/**
 * Preloader: logo de SICAMET + instrumentos de metrología orbitando.
 *
 * Solo aparece UNA VEZ POR SESIÓN y únicamente al entrar por la portada, y dura
 * ~1.4 s. Antes tapaba 3.5 s de cada visita, también a quien llegaba de Google
 * directo a un servicio: es justo cuando la gente se regresa a los resultados.
 * Quién lo ve se decide en el <head> (preloader-init.ts), antes de pintar.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      if (document.documentElement.classList.contains(PRELOADER_SKIP)) {
        setDone(true);
        return;
      }
      try {
        sessionStorage.setItem(PRELOADER_KEY, "1");
      } catch {
        /* modo privado estricto: se mostrará otra vez, no pasa nada */
      }

      const counter = { v: 0 };
      const tl = gsap.timeline({ onComplete: () => setDone(true) });

      tl.from(".pl-logo", { scale: 0.9, opacity: 0, duration: 0.3, ease: "power2.out" })
        .from(
          ".pl-ring",
          { opacity: 0, duration: 0.35, ease: "power2.out", stagger: 0.05 },
          0.05,
        )
        .from(
          ".pl-instr-in",
          {
            scale: 0,
            opacity: 0,
            duration: 0.35,
            ease: "back.out(1.7)",
            stagger: 0.04,
          },
          0.1,
        )
        .to(
          ".pl-logo",
          { scale: 1.04, duration: 0.4, ease: "sine.inOut", yoyo: true, repeat: 1 },
          0.3,
        )
        .to(
          counter,
          {
            v: 100,
            duration: 0.85,
            ease: "power2.inOut",
            onUpdate: () => setCount(Math.round(counter.v)),
          },
          0.05,
        )
        .to(".pl-content", { opacity: 0, scale: 0.96, duration: 0.2, ease: "power2.in" })
        .to(".pl-panel", { yPercent: -100, duration: 0.45, ease: "power4.inOut" }, "-=0.15")
        .to(root.current, { autoAlpha: 0, duration: 0.01 });
    },
    { scope: root },
  );

  if (done) return null;

  return (
    <div ref={root} className="preloader fixed inset-0 z-[100]">
      <div className="pl-panel relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-background">
        <div className="bg-grid absolute inset-0 opacity-50" aria-hidden />

        <div className="pl-content relative flex flex-col items-center">
          {/* Escenario: logo + anillos + instrumentos orbitando */}
          <div className="relative grid h-72 w-72 place-items-center sm:h-80 sm:w-80">
            {/* anillos de calibración giratorios */}
            <span
              className="pl-ring absolute h-72 w-72 rounded-full border border-dashed border-brand/30 sm:h-80 sm:w-80"
              style={{ animation: "spin 14s linear infinite" }}
              aria-hidden
            />
            <span
              className="pl-ring absolute h-56 w-56 rounded-full border border-accent/25"
              style={{ animation: "spinRev 10s linear infinite" }}
              aria-hidden
            />

            {/* instrumentos de metrología orbitando el logo */}
            {ORBIT.map((name, i) => {
              const a = (i / ORBIT.length) * 360;
              return (
                <span
                  key={name}
                  className="pl-instr absolute left-1/2 top-1/2"
                  style={{ transform: `translate(-50%, -50%) rotate(${a}deg) translateY(-130px) rotate(${-a}deg)` }}
                  aria-hidden
                >
                  <span className="pl-instr-in grid h-12 w-12 place-items-center rounded-2xl border border-border bg-card/80 p-1.5 shadow-sm backdrop-blur">
                    <Instrument name={name} />
                  </span>
                </span>
              );
            })}

            {/* logo central */}
            <span className="pl-logo relative block">
              <Image
                src="/sicamet-light.webp"
                alt="SICAMET — Sistemas Integrales de Calibración y Aseguramiento Metrológico"
                width={520}
                height={520}
                quality={100}
                priority
                className="block h-24 w-auto sm:h-28 dark:hidden"
              />
              <Image
                src="/sicamet-dark.webp"
                alt="SICAMET"
                width={520}
                height={520}
                quality={100}
                priority
                className="hidden h-24 w-auto sm:h-28 dark:block"
              />
            </span>
          </div>

          {/* Barra de carga + porcentaje */}
          <div className="mt-8 h-1 w-52 overflow-hidden rounded-full bg-border">
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-75"
              style={{ width: `${count}%` }}
            />
          </div>
          <div className="mt-3 font-mono text-sm text-muted">
            Calibrando experiencia · {count}
            <span className="text-accent-ink">%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
