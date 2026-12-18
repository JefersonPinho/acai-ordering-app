"use client";

import Image from "next/image";
import { Check } from "lucide-react";

import { ElfPop, FRASES_COMPLEMENTO, useElfPop } from "@/components/elf-pop";
import { cn } from "@/lib/utils";

interface ComplementoCardProps {
  complemento: string;
  imagemSrc: string;
  selecionado: boolean;
  desabilitado: boolean;
  onClick: () => void;
  badge?: string;
}

export function ComplementoCard({
  complemento,
  imagemSrc,
  selecionado,
  desabilitado,
  onClick,
  badge,
}: ComplementoCardProps) {
  const { pop, disparar, encerrar } = useElfPop(["sobe", "desce", "desliza"]);

  const handleClick = () => {
    if (!selecionado) {
      disparar(FRASES_COMPLEMENTO[complemento] ?? "Delícia!");
    }
    onClick();
  };

  return (
    <button
      type="button"
      aria-pressed={selecionado}
      onClick={handleClick}
      disabled={desabilitado}
      className={cn(
        "complemento-card group flex flex-col text-left",
        desabilitado && "cursor-not-allowed opacity-40",
      )}
    >
      <span
        className={cn(
          "relative block aspect-square overflow-hidden rounded-2xl border-2 transition-[border-color,box-shadow] duration-200",
          selecionado
            ? "border-brand-green shadow-[0_0_0_3px_rgba(94,160,38,0.25)]"
            : "border-white/15",
        )}
      >
        <Image
          src={imagemSrc}
          alt=""
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 260px"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />

        {selecionado && (
          <span className="absolute inset-0 bg-brand-green/15" aria-hidden="true" />
        )}

        <span
          className={cn(
            "absolute left-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full border-2",
            selecionado
              ? "border-brand-green bg-brand-green text-white"
              : "border-white/80 bg-black/25",
          )}
        >
          {selecionado && <Check className="h-4 w-4" strokeWidth={3} />}
        </span>

        {pop && (
          <ElfPop
            key={pop.id}
            pop={pop}
            className="elf-pop-foto"
            onDone={encerrar}
          />
        )}

        {badge && (
          <span className="absolute right-2 top-2 z-10 rounded-full bg-festive-gold px-2 py-0.5 text-[11px] font-extrabold text-[#2e0f3c] shadow-md">
            {badge}
          </span>
        )}
      </span>

      <span
        className={cn(
          "mt-2.5 text-[0.95rem] font-semibold leading-snug",
          selecionado ? "text-brand-green-light" : "text-white",
        )}
      >
        {complemento}
      </span>
    </button>
  );
}
