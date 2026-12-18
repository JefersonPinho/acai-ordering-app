"use client";

import { useCallback, useEffect, useState } from "react";

import { ElfWithSpoon, PeekingElf } from "@/components/christmas-scene";
import { TEMA_NATAL } from "@/lib/tema";
import { cn } from "@/lib/utils";

/**
 * Personagem de Natal que aparece dentro do card quando a pessoa escolhe
 * algo, fala uma frase e some (≈2,4s). Só um aparece por vez na página.
 * O personagem e o jeito de entrar variam a cada escolha.
 */

/* ---------- personagens extras (SVG próprio) ---------- */

function Snowman() {
  return (
    <svg viewBox="0 0 60 72" className="pop-svg">
      <line x1="16" y1="40" x2="3" y2="30" stroke="#6d4c41" strokeWidth="2.5" strokeLinecap="round" />
      <g className="pop-wave-arm">
        <line x1="44" y1="40" x2="57" y2="28" stroke="#6d4c41" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <circle cx="30" cy="54" r="16" fill="#ffffff" />
      <circle cx="30" cy="30" r="12" fill="#ffffff" />
      <circle cx="30" cy="48" r="1.8" fill="#37474f" />
      <circle cx="30" cy="56" r="1.8" fill="#37474f" />
      <path d="M19 37 Q30 43 41 37 L41 41 Q30 46 19 41 Z" fill="#d32f2f" />
      <rect x="36" y="39" width="5" height="11" rx="1.5" fill="#d32f2f" />
      <circle cx="26" cy="27" r="1.6" fill="#222" />
      <circle cx="34" cy="27" r="1.6" fill="#222" />
      <path d="M30 30 L39 32 L30 33 Z" fill="#fb8c00" />
      <path d="M25 34 Q30 37 35 34" stroke="#222" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <rect x="20" y="15" width="20" height="4" rx="1" fill="#263238" />
      <rect x="23" y="3" width="14" height="13" rx="1.5" fill="#263238" />
      <rect x="23" y="11" width="14" height="3" fill="#d32f2f" />
    </svg>
  );
}

function Gingerbread() {
  return (
    <svg viewBox="0 0 60 72" className="pop-svg">
      <g className="pop-wave-arm">
        <path d="M40 32 L55 22" stroke="#b5651d" strokeWidth="10" strokeLinecap="round" />
      </g>
      <path d="M20 32 L6 40" stroke="#b5651d" strokeWidth="10" strokeLinecap="round" />
      <path d="M24 52 L17 67 M36 52 L43 67" stroke="#b5651d" strokeWidth="11" strokeLinecap="round" />
      <rect x="18" y="28" width="24" height="28" rx="10" fill="#b5651d" />
      <circle cx="30" cy="17" r="13" fill="#b5651d" />
      <path d="M8 40 q-3 -3 0 -6 M52 24 q3 -3 0 -6" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <circle cx="25" cy="15" r="2" fill="#fff" />
      <circle cx="35" cy="15" r="2" fill="#fff" />
      <path d="M24 21 Q30 26 36 21" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <circle cx="30" cy="36" r="2.4" fill="#e53935" />
      <circle cx="30" cy="44" r="2.4" fill="#43a047" />
      <path d="M26 30 L30 33 L34 30" stroke="#fff" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

function Penguin() {
  return (
    <svg viewBox="0 0 60 72" className="pop-svg">
      <ellipse cx="22" cy="68" rx="6" ry="3" fill="#fb8c00" />
      <ellipse cx="38" cy="68" rx="6" ry="3" fill="#fb8c00" />
      <path d="M14 42 Q6 50 9 56" stroke="#263238" strokeWidth="6" strokeLinecap="round" fill="none" />
      <g className="pop-wave-arm">
        <path d="M46 42 Q55 34 54 27" stroke="#263238" strokeWidth="6" strokeLinecap="round" fill="none" />
      </g>
      <ellipse cx="30" cy="46" rx="17" ry="21" fill="#263238" />
      <ellipse cx="30" cy="50" rx="11" ry="15" fill="#ffffff" />
      <circle cx="30" cy="27" r="13" fill="#263238" />
      <ellipse cx="30" cy="30" rx="9" ry="8" fill="#ffffff" />
      <circle cx="26" cy="27" r="1.8" fill="#222" />
      <circle cx="34" cy="27" r="1.8" fill="#222" />
      <path d="M27 31 L33 31 L30 35 Z" fill="#fb8c00" />
      <path d="M17 21 Q24 1 45 6 Q36 10 43 21 Z" fill="#d32f2f" />
      <rect x="15" y="18" width="30" height="5" rx="2.5" fill="#ffffff" />
      <circle cx="46" cy="6" r="3.4" fill="#ffffff" />
      <path d="M18 39 Q30 44 42 39" stroke="#43a047" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function ReindeerFace() {
  return (
    <svg viewBox="0 0 60 72" className="pop-svg">
      <path
        d="M20 24 L14 8 M15 13 L8 10 M15 12 L18 3 M40 24 L46 8 M45 13 L52 10 M45 12 L42 3"
        stroke="#d7b48a"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="13" cy="30" rx="7" ry="3.5" fill="#8d5a2b" transform="rotate(-25 13 30)" />
      <ellipse cx="47" cy="30" rx="7" ry="3.5" fill="#8d5a2b" transform="rotate(25 47 30)" />
      <path d="M16 36 Q16 18 30 18 Q44 18 44 36 Q44 60 30 66 Q16 60 16 36 Z" fill="#9a6332" />
      <ellipse cx="30" cy="54" rx="10" ry="9" fill="#c08a55" />
      <circle cx="24" cy="34" r="4.2" fill="#fff" />
      <circle cx="36" cy="34" r="4.2" fill="#fff" />
      <circle className="pop-eye" cx="25" cy="35" r="2" fill="#222" />
      <circle className="pop-eye" cx="37" cy="35" r="2" fill="#222" />
      <ellipse cx="30" cy="49" rx="4.5" ry="3.5" fill="#3b2412" />
      <path d="M25 57 Q30 61 35 57" stroke="#3b2412" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M17 42 Q30 48 43 42" stroke="#d32f2f" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="30" cy="46" r="2.4" fill="#f5c451" />
    </svg>
  );
}

function SantaFace() {
  return (
    <svg viewBox="0 0 60 72" className="pop-svg">
      <circle cx="30" cy="34" r="15" fill="#f8cfae" />
      <path d="M13 34 Q12 62 30 66 Q48 62 47 34 Q42 46 30 46 Q18 46 13 34 Z" fill="#ffffff" />
      <ellipse cx="25" cy="43" rx="6" ry="2.8" fill="#ffffff" />
      <ellipse cx="35" cy="43" rx="6" ry="2.8" fill="#ffffff" />
      <circle cx="30" cy="39" r="3" fill="#ef9a9a" />
      <circle cx="24" cy="33" r="1.8" fill="#222" />
      <path className="pop-wink" d="M33 33 Q36 31 39 33" stroke="#222" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <circle cx="21" cy="38" r="2.4" fill="#f48fb1" opacity="0.6" />
      <circle cx="39" cy="38" r="2.4" fill="#f48fb1" opacity="0.6" />
      <path d="M13 25 Q20 2 42 6 Q54 10 54 26 L44 21 Q30 17 13 25 Z" fill="#d32f2f" />
      <rect x="12" y="21" width="36" height="7" rx="3.5" fill="#ffffff" />
      <circle cx="54" cy="27" r="4.2" fill="#ffffff" />
    </svg>
  );
}

const PERSONAGENS = [
  () => <PeekingElf />,
  () => <Snowman />,
  () => <ElfWithSpoon />,
  () => <Gingerbread />,
  () => <Penguin />,
  () => <ReindeerFace />,
  () => <SantaFace />,
];

type Entrada = "sobe" | "desce" | "desliza";

/* ---------- controle global: um por vez, sem repetir em seguida ---------- */

let fecharAtivo: (() => void) | null = null;
let ultimoPersonagem = -1;
let ultimaEntrada: Entrada | null = null;

function sortearDiferente(total: number, anterior: number) {
  let n = Math.floor(Math.random() * total);
  if (n === anterior) n = (n + 1) % total;
  return n;
}

interface Pop {
  id: number;
  frase: string;
  personagem: number;
  entrada: Entrada;
}

export function useElfPop(entradas: Entrada[] = ["sobe", "desce"]) {
  const [pop, setPop] = useState<Pop | null>(null);

  const encerrar = useCallback(() => setPop(null), []);

  const disparar = useCallback(
    (frase: string) => {
      if (!TEMA_NATAL) return;

      if (fecharAtivo && fecharAtivo !== encerrar) fecharAtivo();
      fecharAtivo = encerrar;

      const personagem = sortearDiferente(PERSONAGENS.length, ultimoPersonagem);
      ultimoPersonagem = personagem;

      const opcoes = entradas.filter((e) => e !== ultimaEntrada);
      const entrada = (opcoes.length ? opcoes : entradas)[
        Math.floor(Math.random() * (opcoes.length || entradas.length))
      ];
      ultimaEntrada = entrada;

      setPop((atual) => ({
        id: (atual?.id ?? 0) + 1,
        frase,
        personagem,
        entrada,
      }));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [encerrar],
  );

  useEffect(
    () => () => {
      if (fecharAtivo === encerrar) fecharAtivo = null;
    },
    [encerrar],
  );

  return { pop, disparar, encerrar };
}

export function ElfPop({
  pop,
  className,
  onDone,
}: {
  pop: Pop;
  className?: string;
  onDone: () => void;
}) {
  // garantia: some sozinho mesmo se o navegador não avisar o fim da animação
  useEffect(() => {
    const t = setTimeout(onDone, 2700);
    return () => clearTimeout(t);
  }, [onDone]);

  const Personagem = PERSONAGENS[pop.personagem];

  return (
    <span
      className={cn("elf-pop", `entra-${pop.entrada}`, className)}
      aria-hidden="true"
    >
      <span className="elf-pop-char">
        {pop.entrada === "desce" && <span className="elf-pop-thread" />}
        <span className="elf-pop-sparkles">
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
        <Personagem />
      </span>
      <span className="elf-pop-bubble">{pop.frase}</span>
    </span>
  );
}

export function sortear<T>(lista: T[]): T {
  return lista[Math.floor(Math.random() * lista.length)];
}

export const FRASES_TAMANHO: Record<string, string[]> = {
  "200ml": ["Pequeno, mas poderoso!", "Boa pedida!", "Na medida certa!"],
  "330ml": ["O queridinho!", "Ótima escolha!", "Esse é dos bons!"],
  "500ml": ["O gigante! 😋", "Vai dividir? Duvido!", "Modo ceia de Natal!"],
};

export const FRASES_CREME: Record<string, string[]> = {
  "Açaí Tradicional": ["Raiz! 💜", "Clássico é clássico!"],
  "Creme de Ninho": ["Hmm, ninho! 🤤", "Cremosinho!"],
};

export const FRASES_COMPLEMENTO: Record<string, string> = {
  "Cookies Cream": "Cookies! 🍪",
  "M&Ms": "Igual pisca-pisca!",
  Nutella: "Me dá um pouco?!",
  "Chocoball (G)": "Bolonas! 🍫",
  "Chocoball (P)": "Bolinhas!",
  Castanha: "Chique, hein!",
  "Gotas de Chocolate": "Chuva de chocolate!",
  Paçoquita: "Paçoquita! 🥜",
  Cereja: "Cerejinha no topo!",
  Morango: "Vermelho de Natal!",
  "Leite em pó": "Parece neve! ❄️",
  Banana: "Clássico!",
  "Farinha Láctea": "Hmm, que delícia!",
  Amendoim: "Crocante!",
  Granola: "Crocância total!",
  Kiwi: "Verdinho de Natal!",
};
