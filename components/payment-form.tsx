"use client";

import { PaymentMethod } from "@/components/payment-method";
import { TrocoField } from "@/components/troco-field";
import { PixInfo } from "@/components/pix-info";

interface PaymentFormProps {
  formaPagamento: string;
  troco: string;
  totalPedido: number;
  comEntrega?: boolean;
  onPaymentChange: (method: string) => void;
  onTrocoChange: (value: string) => void;
}

export function PaymentForm({
  formaPagamento,
  troco,
  totalPedido,
  comEntrega = false,
  onPaymentChange,
  onTrocoChange,
}: PaymentFormProps) {
  return (
    <div className="premium-panel p-5 sm:p-6">
      <div className="mb-5">
        <h2 className="text-lg font-extrabold text-white">
          Forma de pagamento
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-white/65">
          Escolha como deseja pagar.
        </p>
      </div>

      <PaymentMethod selected={formaPagamento} onSelect={onPaymentChange} />

      {formaPagamento === "pix" && (
        <div className="mt-4">
          <PixInfo total={totalPedido} comEntrega={comEntrega} />
        </div>
      )}

      {formaPagamento === "dinheiro" && (
        <div className="mt-4 border-t border-white/[0.06] pt-4">
          <TrocoField
            value={troco}
            totalPedido={totalPedido}
            onChange={onTrocoChange}
          />
        </div>
      )}
    </div>
  );
}
