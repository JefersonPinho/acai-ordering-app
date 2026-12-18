"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import {
  ACAI_RUNNERS,
  ElfWithAcai,
  ElfWithSpoon,
  Sleigh,
} from "@/components/christmas-scene";

/**
 * Papai Noel e os duendes aparecem de vez em quando em lugares aleatórios
 * do catálogo — mas só dentro das "faixas livres" (<XmasLane />) que ficam
 * entre as seções. Assim eles rolam junto com a página e nunca passam por
 * cima de produtos, textos ou botões.
 *
 * - Sorteia uma faixa que esteja visível na tela no momento.
 * - Um personagem por vez, com intervalo entre as visitas.
 * - Não aparece enquanto a pessoa digita em algum campo.
 * - Não aparece com "reduzir movimento" ligado no aparelho.
 */

type Kind = "sleigh" | "parade" | "runner";
type Dir = "ltr" | "rtl";

interface Visit {
  id: number;
  kind: Kind;
  dir: Dir;
  lane: HTMLElement;
  /** qual modelo de duende correndo com açaí */
  model: number;
  /** duração da travessia, em segundos */
  dur: number;
}

// duendes correndo com açaí aparecem com mais frequência
const KINDS: Kind[] = ["runner", "runner", "sleigh", "parade"];

let lastModel = -1;

const rand = (min: number, max: number) => min + Math.random() * (max - min);

/**
 * Velocidade de cada personagem em px/s. A duração é calculada pela largura
 * da tela, para que andem no mesmo ritmo no celular e no computador
 * (com um limite para não ficarem lentos demais em telas muito largas).
 */
const RITMO: Record<Kind, { speed: number; min: number; max: number }> = {
  runner: { speed: 110, min: 5, max: 13 },
  sleigh: { speed: 150, min: 6, max: 11 },
  parade: { speed: 60, min: 9, max: 20 },
};

function duracao(kind: Kind, larguraTela: number) {
  const { speed, min, max } = RITMO[kind];
  return Math.min(max, Math.max(min, (larguraTela + 150) / speed));
}

/** Faixa vazia onde os personagens podem passar. */
export function XmasLane({ className = "" }: { className?: string }) {
  return (
    <div className={`xmas-lane ${className}`} aria-hidden="true">
      <div className="xmas-lane-stage" data-xmas-lane />
    </div>
  );
}

function visibleLanes(bottomReserved: number) {
  const lanes = Array.from(
    document.querySelectorAll<HTMLElement>("[data-xmas-lane]"),
  );

  return lanes.filter((lane) => {
    const rect = lane.getBoundingClientRect();
    return (
      rect.height > 0 &&
      rect.top >= 0 &&
      rect.bottom <= window.innerHeight - bottomReserved
    );
  });
}

export function ChristmasVisitors({
  bottomReserved = 0,
}: {
  /** altura ocupada embaixo (ex.: barra do pedido), em px */
  bottomReserved?: number;
}) {
  const [visit, setVisit] = useState<Visit | null>(null);
  const lastKind = useRef<Kind | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reserved = useRef(bottomReserved);

  useEffect(() => {
    reserved.current = bottomReserved;
  }, [bottomReserved]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let counter = 0;

    const schedule = (delay: number) => {
      timer.current = setTimeout(spawn, delay);
    };

    const spawn = () => {
      const active = document.activeElement;
      const typing =
        active instanceof HTMLInputElement ||
        active instanceof HTMLTextAreaElement;

      const lanes = visibleLanes(reserved.current);

      // aba escondida, pessoa digitando ou nenhuma faixa à vista:
      // tenta de novo daqui a pouco
      if (document.hidden || typing || lanes.length === 0) {
        schedule(1500);
        return;
      }

      // pode repetir "runner" (o modelo muda), os outros não repetem seguidos
      const options = KINDS.filter(
        (kind) => kind === "runner" || kind !== lastKind.current,
      );
      // primeira visita: duende correndo com açaí; a segunda: Papai Noel
      const kind: Kind =
        counter === 0
          ? "runner"
          : counter === 1
            ? "sleigh"
            : options[Math.floor(Math.random() * options.length)];

      lastKind.current = kind;
      counter += 1;

      let model = Math.floor(Math.random() * ACAI_RUNNERS.length);
      if (model === lastModel) model = (model + 1) % ACAI_RUNNERS.length;
      if (kind === "runner") lastModel = model;

      const lane = lanes[Math.floor(Math.random() * lanes.length)];

      setVisit({
        id: counter,
        model,
        dur: duracao(kind, lane.clientWidth),
        kind,
        dir: Math.random() < 0.5 ? "ltr" : "rtl",
        lane,
      });
    };

    schedule(1200);

    const onEnd = () => {
      setVisit(null);
      schedule(rand(3000, 6000));
    };

    window.addEventListener("xmas-visit-end", onEnd);

    return () => {
      if (timer.current) clearTimeout(timer.current);
      window.removeEventListener("xmas-visit-end", onEnd);
    };
  }, []);

  if (!visit || !visit.lane.isConnected) return null;

  const finish = (event: React.AnimationEvent) => {
    // ignora animações internas (pernas, aceno...)
    if (event.target !== event.currentTarget) return;
    window.dispatchEvent(new Event("xmas-visit-end"));
  };

  const flip = visit.dir === "ltr";
  const ritmo = { animationDuration: `${visit.dur}s` };

  let content: React.ReactNode = null;

  if (visit.kind === "sleigh") {
    content = (
      <div
        key={visit.id}
        className={`visit-sleigh visit-${visit.dir}`}
        style={ritmo}
        onAnimationEnd={finish}
      >
        <div className="sleigh-bob">
          <div className={flip ? "flip-x" : ""}>
            <Sleigh />
          </div>
          <span className={`ho-ho-bubble ${flip ? "is-left" : ""}`}>
            Ho ho ho!
          </span>
        </div>
      </div>
    );
  } else if (visit.kind === "runner") {
    const Runner = ACAI_RUNNERS[visit.model];
    content = (
      <div
        key={visit.id}
        className={`visit-runner visit-${visit.dir}`}
        style={ritmo}
        onAnimationEnd={finish}
      >
        <div className={flip ? "" : "flip-x"}>
          <div className="elf-run">
            <Runner />
          </div>
        </div>
      </div>
    );
  } else {
    content = (
      <div
        key={visit.id}
        className={`visit-parade visit-${visit.dir}`}
        style={ritmo}
        onAnimationEnd={finish}
      >
        <div className={`elf-row ${flip ? "" : "flip-x"}`}>
          <div className="elf-waddle">
            <ElfWithSpoon />
          </div>
          <div className="elf-waddle elf-waddle-delay">
            <ElfWithAcai />
          </div>
        </div>
      </div>
    );
  }

  return createPortal(content, visit.lane);
}
