"use client";

import type React from "react";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Card de escolha com cor própria (usado em "Como você quer receber?"
 * e "Forma de pagamento"). A cor aparece sempre no ícone e num tom leve
 * no fundo; quando escolhido, a borda e o fundo acendem na mesma cor.
 */
export function OptionTile({
  active,
  icon,
  title,
  description,
  color,
  onClick,
}: {
  active: boolean;
  icon: React.ReactNode;
  title: string;
  description: string;
  /** cor da opção, em hex (ex.: #3b82f6) */
  color: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      onClick={onClick}
      style={{ "--tile": color } as React.CSSProperties}
      className={cn("option-tile", active && "is-active")}
    >
      <span className="option-tile-icon" aria-hidden="true">
        {icon}
      </span>

      <span className="min-w-0 flex-1">
        <strong className="block text-base font-extrabold text-white">
          {title}
        </strong>
        <span className="mt-0.5 block text-sm leading-snug text-white/65">
          {description}
        </span>
      </span>

      <span className="option-tile-check" aria-hidden="true">
        {active && <Check className="h-4 w-4" strokeWidth={3} />}
      </span>
    </button>
  );
}
