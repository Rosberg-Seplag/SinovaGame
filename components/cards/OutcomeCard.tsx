/** Tela final de uma run encerrada. */

import { GameState } from "@/engine/types";
import { Button } from "@/components/ui/Button";

const LABEL: Record<GameState["status"], string> = {
  em_andamento: "Em andamento",
  sucesso: "Sucesso — inovação implementada!",
  sucesso_parcial: "Sucesso parcial",
  fracasso: "Fracasso — Capacidade esgotada",
};

export function OutcomeCard({
  state,
  onReset,
}: {
  state: GameState;
  onReset: () => void;
}) {
  return (
    <section className="flex flex-col gap-4">
      <header>
        <h2 className="text-xl font-semibold">{LABEL[state.status]}</h2>
        <p className="mt-1 opacity-80">
          Rodadas: {state.rodada} · Capacidade final: {state.capacidade}
        </p>
      </header>
      <Button onClick={onReset}>Jogar novamente</Button>
    </section>
  );
}
