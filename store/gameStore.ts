/**
 * Estado global da run atual (Zustand).
 *
 * A store apenas orquestra: acha o contexto/escolha e delega o cálculo à
 * engine pura (`makeChoice`). Nenhuma regra de jogo vive aqui — componentes
 * React leem `useGameStore()` e chamam `choose(id)` / `resetRun()`.
 */

import { create } from "zustand";

import { GameState, GameContext } from "@/engine/types";
import {
  createInitialState,
  getContextById,
  makeChoice,
} from "@/engine/gameEngine";
import { loadContexts, INITIAL_CONTEXT_ID } from "@/lib/loadContent";

const contexts: GameContext[] = loadContexts();

function freshState(): GameState {
  return createInitialState(INITIAL_CONTEXT_ID);
}

interface GameStore {
  state: GameState;
  /** Contexto atualmente exibido, ou undefined se a run terminou/está inválida. */
  currentContext: () => GameContext | undefined;
  /** Aplica a escolha `choiceId` do contexto atual. */
  choose: (choiceId: string) => void;
  /** Reinicia a run do zero. */
  resetRun: () => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  state: freshState(),

  currentContext: () => getContextById(contexts, get().state.contextoAtualId),

  choose: (choiceId) => {
    const { state } = get();
    if (state.status !== "em_andamento") return;

    const context = getContextById(contexts, state.contextoAtualId);
    const choice = context?.opcoes.find((o) => o.id === choiceId);
    if (!choice) return;

    set({ state: makeChoice(state, choice) });
  },

  resetRun: () => set({ state: freshState() }),
}));
