"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";

import { TamanhoCard } from "@/components/tamanho-card";
import { ComplementoCard } from "@/components/complemento-card";
import { CremeCard } from "@/components/creme-card";
import { XmasLane } from "@/components/christmas-visitors";
import { TEMA_NATAL } from "@/lib/tema";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  custoExtras,
  extrasDoPedido,
  formatCurrency,
  INCLUSOS,
  precoExtraDe,
} from "@/lib/catalog";

interface Tamanho {
  id: string;
  tamanho: string;
  descricao?: string;
  preco: number;
  precoPromocional?: number | null;
  precoBase: number;
  imagemSrc: string;
}

interface Complemento {
  nome: string;
  imagemSrc: string;
}

interface AcaiBuilderProps {
  tamanhos: Tamanho[];
  cremes: string[];
  complementos: Complemento[];
  onAddToCart: (acai: {
    tamanho: string;
    tamanhoLabel: string;
    preco: number;
    creme: string;
    complementos: string[];
    observacao: string;
  }) => void;
  promocaoAtiva: boolean;
}

const CREME_PADRAO = "Açaí Tradicional";

function StepHeader({
  step,
  title,
  hint,
  extra,
  done,
}: {
  step: number;
  title: string;
  hint?: string;
  extra?: React.ReactNode;
  done?: boolean;
}) {
  return (
    <div className="mb-5 sm:mb-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={`step-badge ${done ? "is-done" : ""}`}
            aria-hidden="true"
          >
            {step}
          </span>
          <h2 className="catalog-heading">{title}</h2>
        </div>
        {extra}
      </div>

      {hint ? (
        <p className="mt-2.5 max-w-[40rem] text-[0.95rem] leading-relaxed text-white/70 sm:pl-12">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function AcaiBuilder({
  tamanhos,
  cremes,
  complementos,
  onAddToCart,
}: AcaiBuilderProps) {
  const [tamanhoSelecionado, setTamanhoSelecionado] = useState("");

  const [cremeSelecionado, setCremeSelecionado] = useState(CREME_PADRAO);

  const [avisoTamanho, setAvisoTamanho] = useState(false);

  const tamanhoSectionRef = useRef<HTMLElement>(null);

  const [complementosSelecionados, setComplementosSelecionados] = useState<
    string[]
  >([]);

  const [observacao, setObservacao] = useState("");

  const extras = extrasDoPedido(complementosSelecionados);

  const valorExtras = custoExtras(complementosSelecionados);

  const tamanhoObj = tamanhos.find((item) => item.id === tamanhoSelecionado);

  const precoTamanho = tamanhoObj?.preco ?? 0;

  const precoTotalItem = precoTamanho + valorExtras;

  const handleComplementoToggle = (complemento: string) => {
    setComplementosSelecionados((prev) => {
      if (prev.includes(complemento)) {
        return prev.filter((item) => item !== complemento);
      }

      return [...prev, complemento];
    });
  };

  const handleAddToCart = () => {
    if (!tamanhoSelecionado || !tamanhoObj) {
      setAvisoTamanho(true);
      tamanhoSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      return;
    }

    onAddToCart({
      tamanho: tamanhoObj.id,
      tamanhoLabel: tamanhoObj.tamanho,
      preco: precoTamanho,
      creme: cremeSelecionado,
      complementos: complementosSelecionados,
      observacao,
    });

    setTamanhoSelecionado("");

    setCremeSelecionado(CREME_PADRAO);

    setComplementosSelecionados([]);

    setObservacao("");
  };

  return (
    <div className="builder-flow">
      <section
        ref={tamanhoSectionRef}
        className="step-section scroll-mt-4"
      >
        <StepHeader
          step={1}
          title="Escolha o tamanho"
          done={!!tamanhoSelecionado}
        />

        {avisoTamanho && !tamanhoSelecionado && (
          <p
            role="alert"
            className="mb-4 rounded-2xl border border-festive-gold/40 bg-festive-gold/10 px-4 py-3 text-sm font-semibold text-festive-gold"
          >
            Toque em um dos tamanhos abaixo para continuar.
          </p>
        )}

        <div
          role="radiogroup"
          aria-label="Tamanho do açaí"
          className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4"
        >
          {tamanhos.map((tamanho) => {
            const temPromocao =
              tamanho.precoPromocional !== null &&
              tamanho.precoPromocional !== undefined &&
              tamanho.preco < tamanho.precoBase;

            return (
              <TamanhoCard
                key={tamanho.id}
                tamanho={tamanho.tamanho}
                descricao={tamanho.descricao}
                preco={tamanho.preco}
                precoOriginal={temPromocao ? tamanho.precoBase : undefined}
                selecionado={tamanhoSelecionado === tamanho.id}
                onClick={() => {
                  setTamanhoSelecionado(tamanho.id);
                  setAvisoTamanho(false);
                }}
                imagemSrc={tamanho.imagemSrc}
              />
            );
          })}
        </div>
      </section>

      {TEMA_NATAL && <XmasLane />}

      <section className="step-section">
        <StepHeader step={2} title="Escolha o creme" done />

        <div
          role="radiogroup"
          aria-label="Creme"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4"
        >
          <CremeCard
            creme={CREME_PADRAO}
            descricao="Só o açaí"
            selecionado={cremeSelecionado === CREME_PADRAO}
            onClick={() => setCremeSelecionado(CREME_PADRAO)}
          />

          {cremes.map((creme) => (
            <CremeCard
              key={creme}
              creme={creme}
              descricao="Açaí com creme de ninho"
              selecionado={cremeSelecionado === creme}
              onClick={() => setCremeSelecionado(creme)}
            />
          ))}
        </div>
      </section>

      {TEMA_NATAL && <XmasLane />}

      <section className="step-section">
        <StepHeader
          step={3}
          title="Complementos"
          done={complementosSelecionados.length > 0}
          hint={`Os ${INCLUSOS} primeiros já estão no preço. A partir do ${
            INCLUSOS + 1
          }º, soma o valor extra mostrado na foto.`}
          extra={
            <span
              className="inclusos-meter"
              aria-label={`${Math.min(
                complementosSelecionados.length,
                INCLUSOS,
              )} de ${INCLUSOS} inclusos escolhidos`}
            >
              {Array.from({ length: INCLUSOS }).map((_, index) => (
                <span
                  key={index}
                  className={
                    index < complementosSelecionados.length ? "is-on" : ""
                  }
                />
              ))}
              <strong>
                {Math.min(complementosSelecionados.length, INCLUSOS)}/
                {INCLUSOS}
              </strong>
            </span>
          }
        />

        {extras.length > 0 && (
          <p className="mb-5 rounded-2xl border border-festive-gold/30 bg-festive-gold/10 px-4 py-3 text-sm font-semibold leading-relaxed text-festive-gold">
            {extras.length} {extras.length === 1 ? "extra" : "extras"}:{" "}
            {extras
              .map((extra) => `${extra.nome} ${formatCurrency(extra.preco)}`)
              .join(" · ")}{" "}
            = {formatCurrency(valorExtras)}
          </p>
        )}

        <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-6 lg:grid-cols-4">
          {complementos.map((complemento) => {
            const selectedIndex = complementosSelecionados.indexOf(
              complemento.nome,
            );

            const selecionado = selectedIndex !== -1;

            const extraSelecionado = selecionado && selectedIndex >= INCLUSOS;

            const seraExtra =
              !selecionado && complementosSelecionados.length >= INCLUSOS;

            const precoExtra = precoExtraDe(complemento.nome);

            return (
              <ComplementoCard
                key={complemento.nome}
                complemento={complemento.nome}
                imagemSrc={complemento.imagemSrc}
                selecionado={selecionado}
                desabilitado={false}
                badge={
                  extraSelecionado || seraExtra
                    ? `+ ${formatCurrency(precoExtra)}`
                    : undefined
                }
                onClick={() => handleComplementoToggle(complemento.nome)}
              />
            );
          })}
        </div>
      </section>

      {TEMA_NATAL && <XmasLane />}

      <section className="step-section">
        <StepHeader
          step={4}
          title="Observações"
          hint="Opcional. Diga se quer pouco creme, sem algum item ou outro detalhe."
        />

        <Textarea
          placeholder="Ex.: pouco creme, sem granola..."
          value={observacao}
          maxLength={250}
          onChange={(event) => setObservacao(event.target.value)}
          className="glass-input min-h-[110px] resize-none pt-3"
        />

        <p className="mt-2 text-right text-sm text-white/45">
          {observacao.length}/250
        </p>
      </section>

      {TEMA_NATAL && <XmasLane />}

      <div>
        <Button
          type="button"
          onClick={handleAddToCart}
          aria-disabled={!tamanhoSelecionado}
          className={`btn-gold min-h-[58px] w-full text-base ${
            tamanhoSelecionado ? "" : "is-waiting"
          }`}
        >
          <span className="flex w-full items-center justify-center gap-2 px-2 sm:justify-between">
            <span className="flex items-center gap-2 font-extrabold">
              <Plus className="h-5 w-5" strokeWidth={2.5} />
              Adicionar ao pedido
            </span>

            {tamanhoSelecionado && (
              <span className="font-extrabold">
                {formatCurrency(precoTotalItem)}
              </span>
            )}
          </span>
        </Button>

        {!tamanhoSelecionado && (
          <p className="mt-3 text-center text-sm text-white/60">
            Escolha o tamanho (etapa 1) para adicionar o açaí.
          </p>
        )}
      </div>
    </div>
  );
}
