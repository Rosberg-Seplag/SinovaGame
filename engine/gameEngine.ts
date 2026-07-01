/**
 * Núcleo da máquina de estados. Recebe estado + escolha, devolve novo estado.
 * Nenhuma linha aqui sabe que React existe.
 */

import { Choice, GameContext, GameState, RunResult } from "./types";
import { Rng, defaultRng } from "./rng";
import { resolveChoice } from "./resolver";

/** Capacidade inicial de uma run. Ajustável no balanceamento pós-loop. */
export const CAPACIDADE_INICIAL = 100;

/** Cria o estado inicial de uma nova run. */
export function createInitialState(contextoInicialId: string): GameState {
  return {
    capacidade: CAPACIDADE_INICIAL,
    contextoAtualId: contextoInicialId,
    historico: [],
    flags: {},
    rodada: 0,
    status: "em_andamento",
  };
}

/** Busca um contexto por id na lista carregada. */
export function getContextById(
  contexts: GameContext[],
  id: string,
): GameContext | undefined {
  return contexts.find((c) => c.id === id);
}

/**
 * Aplica uma escolha ao estado e devolve o próximo estado.
 *
 * Regras de término:
 * - Capacidade <= 0            → "fracasso"
 * - próximo contexto === "FIM" → "sucesso"
 * - caso contrário            → "em_andamento"
 */
export function makeChoice(
  state: GameState,
  choice: Choice,
  rng: Rng = defaultRng(),
): GameState {
  if (state.status !== "em_andamento") {
    return state;
  }

  const outcome = resolveChoice(state, choice, rng);

  const status: GameState["status"] =
    outcome.novaCapacidade <= 0
      ? "fracasso"
      : choice.proximoContextoId === "FIM"
        ? "sucesso"
        : "em_andamento";

  return {
    ...state,
    capacidade: outcome.novaCapacidade,
    contextoAtualId: outcome.proximoContextoId,
    historico: [
      ...state.historico,
      { contextoId: state.contextoAtualId, escolhaId: choice.id },
    ],
    flags: outcome.flags,
    rodada: state.rodada + 1,
    status,
  };
}

/** Extrai um resumo da run (para persistência/ranking). */
export function toRunResult(state: GameState): RunResult {
  return {
    status: state.status,
    capacidadeFinal: state.capacidade,
    rodadas: state.rodada,
    historico: state.historico,
  };
}
