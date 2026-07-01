/**
 * Resolução de uma escolha: aplica custo, risco e efeitos, produzindo um
 * `Outcome`. Função pura — dado o mesmo estado, escolha e rng, sempre devolve
 * o mesmo resultado.
 */

import { Choice, GameState, Outcome } from "./types";
import { Rng } from "./rng";

export function resolveChoice(
  state: GameState,
  choice: Choice,
  rng: Rng,
): Outcome {
  const falhouPorRisco = rng() < choice.risco;

  // Custo sempre debita; os efeitos podem adicionar/remover Capacidade extra.
  // Capacidade nunca fica negativa.
  const bruta =
    state.capacidade - choice.custoCapacidade + choice.efeitos.capacidade;
  const novaCapacidade = Math.max(0, bruta);

  return {
    novaCapacidade,
    falhouPorRisco,
    flags: { ...state.flags, ...choice.efeitos.flags },
    proximoContextoId: choice.proximoContextoId,
  };
}
