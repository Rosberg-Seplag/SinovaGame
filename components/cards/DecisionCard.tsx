/** Renderiza o contexto atual e suas opções. Sem lógica de jogo. */

import { GameContext } from "@/engine/types";
import { Button } from "@/components/ui/Button";

export function DecisionCard({
  context,
  onChoose,
}: {
  context: GameContext;
  onChoose: (choiceId: string) => void;
}) {
  return (
    <section className="flex flex-col gap-4">
      <header>
        <p className="text-xs uppercase opacity-60">{context.categoria}</p>
        <h2 className="text-xl font-semibold">{context.titulo}</h2>
        <p className="mt-1 opacity-80">{context.descricao}</p>
      </header>

      <ul className="flex flex-col gap-2">
        {context.opcoes.map((opcao) => (
          <li key={opcao.id}>
            <Button
              className="w-full"
              onClick={() => onChoose(opcao.id)}
            >
              <span className="block">{opcao.texto}</span>
              <span className="mt-1 block text-xs opacity-60">
                Custo: {opcao.custoCapacidade} · Risco:{" "}
                {Math.round(opcao.risco * 100)}%
              </span>
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
