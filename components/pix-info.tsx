"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

import { PIX } from "@/lib/pix";

/** Card com a chave Pix e botão de copiar, mostrado quando escolhe Pix. */
export function PixInfo({
  total,
  comEntrega = false,
}: {
  total: number;
  /** pedido com entrega: avisa que a taxa ainda será somada */
  comEntrega?: boolean;
}) {
  const [copiado, setCopiado] = useState(false);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(PIX.chave);
    } catch {
      // navegadores antigos: seleciona o texto num campo temporário
      const campo = document.createElement("textarea");
      campo.value = PIX.chave;
      document.body.appendChild(campo);
      campo.select();
      document.execCommand("copy");
      campo.remove();
    }
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  };

  return (
    <div className="pix-info">
      <p className="text-sm font-black text-white">Pague pelo Pix</p>
      <p className="mt-0.5 text-xs text-white/55">
        Copie a chave, pague{" "}
        <strong className="text-white/80">
          R$ {total.toFixed(2).replace(".", ",")}
        </strong>
        {comEntrega ? " + taxa de entrega (confirmamos no WhatsApp)" : ""} no
        app do seu banco e envie o comprovante no WhatsApp.
      </p>

      <dl className="mt-4 space-y-3">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-white/45">
            Chave Pix ({PIX.tipo.toLowerCase()})
          </dt>
          <dd className="mt-0.5 text-lg font-extrabold tracking-wide text-white">
            {PIX.chaveFormatada}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-white/45">
            Favorecido
          </dt>
          <dd className="mt-0.5 text-sm font-semibold text-white">
            {PIX.favorecido}
          </dd>
        </div>
      </dl>

      <button
        type="button"
        onClick={copiar}
        className={`pix-copy ${copiado ? "is-copied" : ""}`}
        aria-live="polite"
      >
        {copiado ? (
          <>
            <Check className="h-4 w-4" strokeWidth={3} />
            Chave copiada!
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" />
            Copiar chave Pix
          </>
        )}
      </button>
    </div>
  );
}
