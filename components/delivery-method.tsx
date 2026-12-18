"use client";

import { Bike, Store } from "lucide-react";

import { OptionTile } from "@/components/option-tile";

type DeliveryType = "" | "entrega" | "retirada";

interface DeliveryMethodProps {
  selected: DeliveryType;
  onSelect: (method: "entrega" | "retirada") => void;
}

export function DeliveryMethod({ selected, onSelect }: DeliveryMethodProps) {
  return (
    <div className="premium-panel h-full p-5 sm:p-6">
      <div className="mb-5">
        <h2 className="text-lg font-extrabold text-white">
          Como você quer receber?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-white/65">
          Toque em uma das opções.
        </p>
      </div>

      <div
        role="radiogroup"
        aria-label="Forma de recebimento"
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1"
      >
        <OptionTile
          active={selected === "entrega"}
          color="#4f9dff"
          icon={<Bike className="h-6 w-6" />}
          title="Entrega"
          description="Receba no seu endereço"
          onClick={() => onSelect("entrega")}
        />

        <OptionTile
          active={selected === "retirada"}
          color="#ff9f43"
          icon={<Store className="h-6 w-6" />}
          title="Retirada"
          description="Retire no local"
          onClick={() => onSelect("retirada")}
        />
      </div>
    </div>
  );
}
