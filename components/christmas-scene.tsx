"use client";

import { useState } from "react";

/**
 * Personagens de Natal em SVG (sem imagens externas).
 * - ChristmasScene: duende pendurado no pisca-pisca do cabeçalho
 * - Os demais são usados por ChristmasVisitors, que os faz aparecer
 *   aleatoriamente pela tela.
 *
 * Tudo é decorativo: aria-hidden e sem receber cliques.
 */

const SKIN = "#f8cfae";
const RED = "#d32f2f";
const GREEN = "#2e7d32";
const GOLD = "#f5c451";

function Reindeer({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* pernas de trás e da frente (galopando) */}
      <g className="deer-leg deer-leg-a">
        <line x1="30" y1="54" x2="27" y2="70" />
        <line x1="52" y1="54" x2="55" y2="70" />
      </g>
      <g className="deer-leg deer-leg-b">
        <line x1="34" y1="54" x2="34" y2="70" />
        <line x1="48" y1="54" x2="48" y2="70" />
      </g>

      <ellipse cx="60" cy="46" rx="3.5" ry="2.5" fill="#f4e7d7" />
      <ellipse cx="41" cy="50" rx="20" ry="9" fill="#9a6332" />
      <ellipse cx="41" cy="54" rx="13" ry="3.5" fill="#c08a55" opacity="0.7" />
      <polygon points="24,48 13,32 20,28 31,44" fill="#9a6332" />
      <ellipse cx="12" cy="30" rx="8" ry="5.5" fill="#9a6332" />
      <ellipse cx="5" cy="32" rx="4" ry="3" fill="#b77a43" />
      <circle cx="2.2" cy="31.5" r="1.8" fill="#3b2412" />
      <circle cx="11" cy="28" r="1.3" fill="#1a0f08" />
      <ellipse
        cx="19"
        cy="26"
        rx="3.4"
        ry="1.6"
        fill="#7a4b22"
        transform="rotate(-25 19 26)"
      />
      <path
        d="M13 25 L11 15 M11 19 L6 15 M11 15 L14 10 M17 25 L20 15 M20 19 L25 15 M20 15 L18 10"
        stroke="#e2c29b"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* coleira com sininho */}
      <path
        d="M25 43 Q29 49 26 55"
        stroke={RED}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="27" cy="56" r="2.2" fill={GOLD} />
    </g>
  );
}

export function Sleigh() {
  return (
    <svg viewBox="0 0 250 92" className="sleigh-svg">
      <Reindeer x={0} y={6} />
      <Reindeer x={58} y={10} />

      {/* rédeas */}
      <path
        d="M28 52 Q90 40 166 44 M86 56 Q120 50 166 46"
        stroke="#6b3d1a"
        strokeWidth="1.4"
        fill="none"
      />

      {/* saco de presentes */}
      <ellipse cx="222" cy="40" rx="17" ry="19" fill="#8d6e63" />
      <rect x="208" y="20" width="11" height="10" rx="1.5" fill={GREEN} />
      <rect x="212.5" y="20" width="2" height="10" fill={GOLD} />
      <rect x="221" y="16" width="12" height="12" rx="1.5" fill="#1e88e5" />
      <rect x="226" y="16" width="2" height="12" fill="#fff" />

      {/* Papai Noel */}
      <ellipse cx="184" cy="48" rx="18" ry="14" fill={RED} />
      <rect x="167" y="46" width="34" height="4.5" fill="#222" />
      <rect x="180" y="45" width="7" height="6.5" rx="1" fill={GOLD} />
      <path
        d="M178 42 L164 47"
        stroke={RED}
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <circle cx="163" cy="47" r="3.2" fill="#fff" />

      <circle cx="176" cy="26" r="9.5" fill={SKIN} />
      <path
        d="M166 26 Q167 43 176 45 Q186 43 186 28 Q176 34 166 26 Z"
        fill="#fff"
      />
      <ellipse cx="172" cy="29.5" rx="5.5" ry="2.2" fill="#fff" />
      <circle cx="169.5" cy="26.5" r="2" fill="#ef9a9a" />
      <circle cx="172" cy="22.5" r="1.3" fill="#222" />
      <path
        d="M167 20 Q174 4 191 9 Q200 13 201 25 L187 19 Q176 17 167 20 Z"
        fill={RED}
      />
      <rect x="165" y="17" width="24" height="5.5" rx="2.75" fill="#fff" />
      <circle cx="201.5" cy="26" r="3.4" fill="#fff" />

      {/* braço acenando */}
      <g className="santa-wave">
        <path
          d="M186 40 L196 24"
          stroke={RED}
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <circle cx="197" cy="22" r="3.4" fill="#fff" />
      </g>

      {/* trenó */}
      <path
        d="M132 50 L228 50 Q240 48 238 32 L243 32 Q247 62 218 74 L154 74 Q130 74 132 50 Z"
        fill="#b71c1c"
        stroke={GOLD}
        strokeWidth="2"
      />
      <path
        d="M146 58 Q186 64 226 56"
        stroke={GOLD}
        strokeWidth="1.5"
        fill="none"
        opacity="0.8"
      />
      <path
        d="M154 74 L154 84 M218 74 L218 84 M122 78 Q118 84 130 85 L232 85"
        stroke={GOLD}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function ElfBody({
  tunic,
  hat,
  mouthOpen = false,
}: {
  tunic: string;
  hat: string;
  mouthOpen?: boolean;
}) {
  return (
    <>
      <g className="elf-leg elf-leg-a">
        <line x1="24" y1="58" x2="24" y2="71" stroke="#fff" strokeWidth="4.5" />
        <line
          x1="24"
          y1="58"
          x2="24"
          y2="71"
          stroke={RED}
          strokeWidth="4.5"
          strokeDasharray="3 3"
        />
        <path
          d="M22 72 Q28 74 31 68"
          stroke={hat}
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
      </g>
      <g className="elf-leg elf-leg-b">
        <line x1="33" y1="58" x2="33" y2="71" stroke="#fff" strokeWidth="4.5" />
        <line
          x1="33"
          y1="58"
          x2="33"
          y2="71"
          stroke={RED}
          strokeWidth="4.5"
          strokeDasharray="3 3"
        />
        <path
          d="M31 72 Q37 74 40 68"
          stroke={hat}
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      <path
        d="M17 40 H41 L45 60 L41 57 L37 60 L33 57 L29 60 L25 57 L21 60 L17 57 L13 60 Z"
        fill={tunic}
      />
      <rect x="16" y="48" width="26" height="3.5" fill="#6d4c41" />
      <rect x="27" y="47.5" width="4.5" height="4.5" rx="0.8" fill={GOLD} />

      <polygon points="20,29 11,24 21,34" fill={SKIN} />
      <polygon points="38,29 47,24 37,34" fill={SKIN} />
      <circle cx="29" cy="30" r="10" fill={SKIN} />
      <circle cx="24" cy="33" r="2.2" fill="#f48fb1" opacity="0.6" />
      <circle cx="36" cy="33" r="2.2" fill="#f48fb1" opacity="0.6" />
      <circle cx="27" cy="29" r="1.4" fill="#222" />
      <circle cx="33" cy="29" r="1.4" fill="#222" />
      {mouthOpen ? (
        <ellipse cx="31" cy="35" rx="2.4" ry="2.8" fill="#7a2e2e" />
      ) : (
        <path
          d="M27 34 Q31 37.5 35 34"
          stroke="#7a3e2b"
          strokeWidth="1.4"
          fill="none"
          strokeLinecap="round"
        />
      )}

      <path d="M18 24 Q24 2 49 6 Q37 11 40 24 Z" fill={hat} />
      <rect x="17" y="21" width="24" height="4.5" rx="2.25" fill="#fff" />
      <circle className="elf-bell" cx="49.5" cy="6.5" r="2.6" fill={GOLD} />
    </>
  );
}

export function ElfWithAcai() {
  return (
    <svg viewBox="0 0 80 80" className="elf-svg">
      <ElfBody tunic={GREEN} hat={RED} />

      <g className="acai-wobble">
        {/* copo de açaí gigante */}
        <path d="M43 34 L73 34 L69 76 L47 76 Z" fill="#efe6f5" />
        <path d="M44.2 46 L71.8 46 L70.6 60 L45.4 60 Z" fill="#5b2a6e" />
        <path d="M45.4 60 L70.6 60 L70.1 66 L45.9 66 Z" fill="#fff8e7" />
        <path d="M45.9 66 L70.1 66 L69 76 L47 76 Z" fill="#4a1f5c" />
        <path d="M43 34 L73 34 L72 42 L44 42 Z" fill="#6b3380" />
        <ellipse cx="58" cy="33" rx="16" ry="6" fill="#f3e0c0" />
        <circle cx="51" cy="31" r="1.5" fill="#b9853f" />
        <circle cx="56" cy="34" r="1.5" fill="#b9853f" />
        <circle cx="64" cy="32" r="1.5" fill="#b9853f" />
        <circle cx="60" cy="29.5" r="1.3" fill="#7fd13b" />
        <path
          d="M57 26 Q53 21 57 19 Q58 20 58 21 Q59 20 60 19 Q63 21 59 26 Z"
          fill="#e53935"
        />
        <line
          x1="64"
          y1="30"
          x2="72"
          y2="17"
          stroke="#cfd8dc"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </g>

      {/* braços abraçando o copo */}
      <path
        d="M36 43 Q42 48 48 47"
        stroke={GREEN}
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="48.5" cy="47" r="2.6" fill={SKIN} />
    </svg>
  );
}

export function ElfWithSpoon() {
  return (
    <svg viewBox="0 0 80 80" className="elf-svg">
      <ElfBody tunic={RED} hat={GREEN} mouthOpen />

      <g className="spoon-wave">
        <path
          d="M37 44 L47 31"
          stroke={RED}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="47.5" cy="30" r="2.6" fill={SKIN} />
        <line
          x1="48"
          y1="34"
          x2="52"
          y2="8"
          stroke="#cfd8dc"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <ellipse
          cx="52.5"
          cy="6"
          rx="5"
          ry="6.5"
          fill="#cfd8dc"
          transform="rotate(8 52.5 6)"
        />
      </g>
    </svg>
  );
}

export function HangingElf() {
  return (
    <svg viewBox="0 0 58 80" className="hanging-svg">
      {/* braços segurando o fio */}
      <path
        d="M21 42 L18 6 M37 42 L40 6"
        stroke={GREEN}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="18" cy="4.5" r="3" fill={SKIN} />
      <circle cx="40" cy="4.5" r="3" fill={SKIN} />
      <ElfBody tunic={GREEN} hat={RED} />
    </svg>
  );
}

/** Duende acenando, para espiar pela borda da tela. */
export function PeekingElf() {
  return (
    <svg viewBox="0 0 70 80" className="elf-svg">
      <ElfBody tunic={GREEN} hat={RED} />
      <g className="santa-wave">
        <path
          d="M38 44 L50 30"
          stroke={GREEN}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="51" cy="28.5" r="3" fill={SKIN} />
      </g>
    </svg>
  );
}

const FRASES_PENDURADO = [
  "Ei! Me solta! 😆",
  "Tô só arrumando as luzes!",
  "Uiii, cócegas!",
  "Já pediu seu açaí?",
];

export function ChristmasScene() {
  // toque no duende pendurado: ele dá uma cambalhota e fala algo
  const [fala, setFala] = useState<{ id: number; texto: string } | null>(null);

  const cutucar = () => {
    setFala((atual) => ({
      id: (atual?.id ?? 0) + 1,
      texto:
        FRASES_PENDURADO[((atual?.id ?? 0) + 1) % FRASES_PENDURADO.length],
    }));
  };

  return (
    <div className="xmas-scene">
      <div className="hanging-elf">
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={cutucar}
          className="hanging-elf-btn"
        >
          <span
            key={fala?.id ?? 0}
            className={fala ? "hanging-elf-flip" : undefined}
          >
            <HangingElf />
          </span>
        </button>

        {fala && (
          <span
            key={fala.id}
            className="hanging-elf-bubble"
            aria-hidden="true"
            onAnimationEnd={() => setFala(null)}
          >
            {fala.texto}
          </span>
        )}
      </div>
    </div>
  );
}

/* ---------- Duendes correndo com o caroço de açaí ---------- */

/** Caroço/fruta de açaí: bolinha roxo-escura com brilho e "coroinha". */
function AcaiBerry({
  cx,
  cy,
  r,
  rolando = false,
}: {
  cx: number;
  cy: number;
  r: number;
  rolando?: boolean;
}) {
  return (
    <g className={rolando ? "berry-roll" : undefined}>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="#2c0b3a"
        stroke="#d7b8e8"
        strokeWidth="1.6"
        strokeOpacity="0.85"
      />
      <circle cx={cx - r * 0.12} cy={cy - r * 0.12} r={r * 0.82} fill="#521a69" />
      <ellipse
        cx={cx - r * 0.38}
        cy={cy - r * 0.4}
        rx={r * 0.26}
        ry={r * 0.16}
        fill="#ffffff"
        opacity="0.55"
        transform={`rotate(-35 ${cx - r * 0.38} ${cy - r * 0.4})`}
      />
      <circle cx={cx + r * 0.3} cy={cy + r * 0.35} r={r * 0.1} fill="#2a0b38" />
      {/* coroinha onde o caroço prende no cacho */}
      <path
        d={`M${cx - r * 0.25} ${cy - r * 0.92} L${cx} ${cy - r * 1.12} L${cx + r * 0.25} ${cy - r * 0.92} Z`}
        fill="#6d8f2a"
      />
    </g>
  );
}

const RUN_VB_H = 80;

/** 1. Abraçando o caroço gigante, correndo. */
function RunnerHug() {
  return (
    <svg viewBox={`0 0 76 ${RUN_VB_H}`} className="runner-svg">
      <ElfBody tunic={GREEN} hat={RED} mouthOpen />
      <AcaiBerry cx={55} cy={52} r={18} />
      <path
        d="M36 44 Q42 52 46 54"
        stroke={GREEN}
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="46.5" cy="54" r="2.6" fill={SKIN} />
    </svg>
  );
}

/** 2. Caroço erguido acima da cabeça, como troféu. */
function RunnerOverhead() {
  return (
    <svg viewBox={`0 0 70 ${RUN_VB_H}`} className="runner-svg">
      {/* braços abertos para os lados, segurando o caroço acima da cabeça */}
      <path
        d="M20 50 Q8 40 16 22 M38 50 Q52 40 46 22"
        stroke={RED}
        strokeWidth="4.5"
        strokeLinecap="round"
        fill="none"
      />
      <g transform="translate(6 18) scale(0.78)">
        <ElfBody tunic={RED} hat={GREEN} mouthOpen />
      </g>
      <AcaiBerry cx={31} cy={15} r={15} />
      <circle cx="16" cy="21" r="2.6" fill={SKIN} />
      <circle cx="46" cy="21" r="2.6" fill={SKIN} />
    </svg>
  );
}

/** 3. Empurrando o caroço, que vai rolando na frente. */
function RunnerPush() {
  return (
    <svg viewBox={`0 0 100 ${RUN_VB_H}`} className="runner-svg">
      <g transform="rotate(12 30 70)">
        <ElfBody tunic={GREEN} hat={RED} />
        <path
          d="M37 44 L56 46"
          stroke={GREEN}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="57" cy="46" r="2.6" fill={SKIN} />
      </g>
      <AcaiBerry cx={78} cy={58} r={19} rolando />
    </svg>
  );
}

/** 4. Dois duendes carregando um caroço juntos. */
function RunnerDuo() {
  return (
    <svg viewBox={`0 0 128 ${RUN_VB_H}`} className="runner-svg">
      <ElfBody tunic={RED} hat={GREEN} mouthOpen />
      <g transform="translate(70 0)">
        <ElfBody tunic={GREEN} hat={RED} />
      </g>
      <AcaiBerry cx={64} cy={36} r={17} />
      <path
        d="M37 44 L50 38 M93 44 L80 38"
        stroke="#b71c1c"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="50" cy="38" r="2.4" fill={SKIN} />
      <circle cx="80" cy="38" r="2.4" fill={SKIN} />
    </svg>
  );
}

/** 5. Fugindo de um caroço gigante que rola atrás dele. */
function RunnerChased() {
  return (
    <svg viewBox={`0 0 112 ${RUN_VB_H}`} className="runner-svg">
      <AcaiBerry cx={22} cy={58} r={21} rolando />
      <g transform="translate(54 0)">
        <ElfBody tunic={GREEN} hat={RED} mouthOpen />
        <g className="santa-wave">
          <path
            d="M20 44 L8 30"
            stroke={GREEN}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="7" cy="29" r="2.6" fill={SKIN} />
        </g>
        <path
          d="M38 44 L50 32"
          stroke={GREEN}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="51" cy="31" r="2.6" fill={SKIN} />
        {/* gotinhas de susto */}
        <path
          d="M44 14 q2 4 0 6 q-2 -2 0 -6 Z M50 20 q2 4 0 6 q-2 -2 0 -6 Z"
          fill="#90caf9"
        />
      </g>
    </svg>
  );
}

export const ACAI_RUNNERS = [
  RunnerHug,
  RunnerOverhead,
  RunnerPush,
  RunnerDuo,
  RunnerChased,
];
