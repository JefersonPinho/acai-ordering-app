"use client";

import Image from "next/image";
import { Check } from "lucide-react";

import {
  ElfPop,
  FRASES_TAMANHO,
  sortear,
  useElfPop,
} from "@/components/elf-pop";
import { formatCurrency } from "@/lib/catalog";
import { cn } from "@/lib/utils";

interface TamanhoCardProps {
  tamanho: string;
  descricao?: string;
  preco: number;
  precoOriginal?: number;
  selecionado: boolean;
  onClick: () => void;
  imagemSrc: string;
}

export function TamanhoCard({
  tamanho,
  descricao,
  preco,
  precoOriginal,
  selecionado,
  onClick,
  imagemSrc,
}: TamanhoCardProps) {
  const promocao = precoOriginal !== undefined && precoOriginal > preco;
  const label = tamanho.replace("ml", " ML");
  const { pop, disparar, encerrar } = useElfPop();

  const handleClick = () => {
    if (!selecionado) {
      disparar(sortear(FRASES_TAMANHO[tamanho] ?? ["Boa escolha!"]));
    }
    onClick();
  };

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selecionado}
      aria-label={`Açaí ${label}, ${formatCurrency(preco)}`}
      onClick={handleClick}
      className={cn(
        "option-card group relative flex w-full items-center gap-4 overflow-hidden rounded-3xl border-2 p-3 pr-4 text-left",
        // a partir de 640px: card vertical em 3 colunas
        "sm:min-h-[260px] sm:flex-col sm:gap-0 sm:px-4 sm:pb-5 sm:pt-6 sm:text-center",
        selecionado
          ? "is-selected border-brand-green bg-brand-green/12"
          : "border-white/15 bg-white/[0.05]",
      )}
    >
      {pop && (
        <ElfPop
          key={pop.id}
          pop={pop}
          className="elf-pop-tamanho"
          onDone={encerrar}
        />
      )}

      {promocao && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-festive-red px-2.5 py-1 text-[11px] font-bold text-white shadow-md">
          Oferta
        </span>
      )}

      <span className="relative h-[84px] w-[72px] shrink-0 sm:h-[150px] sm:w-full">
        <Image
          src={imagemSrc}
          alt=""
          fill
          sizes="(max-width: 640px) 90px, 220px"
          className="object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </span>

      <span className="flex min-w-0 flex-1 flex-col sm:mt-4 sm:items-center">
        <strong className="text-lg font-extrabold uppercase tracking-wide text-white">
          {label}
        </strong>

        {descricao && (
          <span className="mt-0.5 text-sm text-white/60">{descricao}</span>
        )}

        <span className="mt-1.5 flex flex-wrap items-baseline gap-x-2 sm:justify-center">
          {promocao && (
            <span className="text-sm text-white/45 line-through">
              {formatCurrency(precoOriginal!)}
            </span>
          )}
          <span className="text-lg font-extrabold text-brand-green-light">
            {formatCurrency(preco)}
          </span>
        </span>
      </span>

      <span
        className={cn(
          "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-colors sm:absolute sm:right-3 sm:top-3",
          selecionado
            ? "border-brand-green bg-brand-green text-white"
            : "border-white/35",
        )}
        aria-hidden="true"
      >
        {selecionado && <Check className="h-4 w-4" strokeWidth={3} />}
      </span>
    </button>
  );
}
