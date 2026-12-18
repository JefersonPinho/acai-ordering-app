"use client";

import { Check } from "lucide-react";

import {
  ElfPop,
  FRASES_CREME,
  sortear,
  useElfPop,
} from "@/components/elf-pop";
import { cn } from "@/lib/utils";

interface CremeCardProps {
  creme: string;
  descricao: string;
  selecionado: boolean;
  onClick: () => void;
}

export function CremeCard({
  creme,
  descricao,
  selecionado,
  onClick,
}: CremeCardProps) {
  const { pop, disparar, encerrar } = useElfPop();

  const handleClick = () => {
    if (!selecionado) {
      disparar(sortear(FRASES_CREME[creme] ?? ["Boa escolha!"]));
    }
    onClick();
  };

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selecionado}
      onClick={handleClick}
      className={cn(
        "option-card relative flex min-h-[84px] w-full overflow-hidden items-center justify-between gap-4 rounded-3xl border-2 px-5 py-4 text-left",
        selecionado
          ? "is-selected border-brand-green bg-brand-green/12"
          : "border-white/15 bg-white/[0.05]",
      )}
    >
      {pop && (
        <ElfPop
          key={pop.id}
          pop={pop}
          className="elf-pop-creme"
          onDone={encerrar}
        />
      )}

      <span className="min-w-0">
        <span
          className={cn(
            "block text-base font-bold leading-snug",
            selecionado ? "text-white" : "text-white",
          )}
        >
          {creme}
        </span>

        <span className="mt-1.5 block text-sm leading-relaxed text-white/65">
          {descricao}
        </span>
      </span>

      <span
        aria-hidden="true"
        className={cn(
          "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
          selecionado
            ? "border-brand-green bg-brand-green text-white"
            : "border-white/35",
        )}
      >
        {selecionado && <Check className="h-4 w-4" strokeWidth={3} />}
      </span>
    </button>
  );
}
