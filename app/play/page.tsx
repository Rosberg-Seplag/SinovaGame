"use client";

import Link from "next/link";

import { useGameStore } from "@/store/gameStore";
import { CapacityBar } from "@/components/ui/CapacityBar";
import { DecisionCard } from "@/components/cards/DecisionCard";
import { OutcomeCard } from "@/components/cards/OutcomeCard";

export default function PlayPage() {
  const state = useGameStore((s) => s.state);
  const currentContext = useGameStore((s) => s.currentContext);
  const choose = useGameStore((s) => s.choose);
  const resetRun = useGameStore((s) => s.resetRun);

  const context = currentContext();
  const emAndamento = state.status === "em_andamento";

  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-6 p-8">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-sm opacity-70">
          ← Menu
        </Link>
        <span className="text-sm opacity-70">Rodada {state.rodada}</span>
      </div>

      <CapacityBar value={state.capacidade} />

      {emAndamento && context ? (
        <DecisionCard context={context} onChoose={choose} />
      ) : (
        <OutcomeCard state={state} onReset={resetRun} />
      )}

      {emAndamento && !context && (
        <p className="opacity-70">
          Nenhum contexto encontrado — adicione conteúdo em{" "}
          <code>data/contextos/</code>.
        </p>
      )}
    </main>
  );
}
