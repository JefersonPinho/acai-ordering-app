"use client";

import { Banknote, QrCode } from "lucide-react";

import { OptionTile } from "@/components/option-tile";

interface PaymentMethodProps {
  selected: string;
  onSelect: (method: string) => void;
}

export function PaymentMethod({ selected, onSelect }: PaymentMethodProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Forma de pagamento"
      className="grid grid-cols-1 gap-3 sm:grid-cols-2"
    >
      <OptionTile
        active={selected === "pix"}
        color="#2ec4b6"
        icon={<QrCode className="h-6 w-6" />}
        title="Pix"
        description="Pague pelo Pix"
        onClick={() => onSelect("pix")}
      />

      <OptionTile
        active={selected === "dinheiro"}
        color="#6fbf2e"
        icon={<Banknote className="h-6 w-6" />}
        title="Dinheiro"
        description="Diga se precisa de troco"
        onClick={() => onSelect("dinheiro")}
      />
    </div>
  );
}
