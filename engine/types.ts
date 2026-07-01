/**
 * Tipos centrais do Inova Game.
 *
 * A engine é TypeScript puro — nada aqui sabe que React/Next existem.
 * O jogo é uma máquina de estados: o jogador gasta `Capacidade` ao escolher
 * ações dentro de contextos, até implementar a solução (sucesso) ou ficar
 * sem Capacidade (fracasso).
 */

/** Uma opção de ação dentro de um contexto. */
export interface Choice {
  id: string;
  texto: string;
  /** Quanto de Capacidade esta escolha consome (valor positivo). */
  custoCapacidade: number;
  /** Probabilidade de a escolha falhar por risco, de 0 a 1. */
  risco: number;
  efeitos: {
    /** Delta direto de Capacidade aplicado além do custo (pode ser negativo). */
    capacidade: number;
    /** Flags de estado ligadas/desligadas por esta escolha. */
    flags?: Record<string, boolean>;
  };
  /** Id do próximo contexto, ou "FIM" para encerrar a run com sucesso. */
  proximoContextoId: string;
}

/** Um ponto de decisão da run: contexto + opções disponíveis. */
export interface GameContext {
  id: string;
  titulo: string;
  descricao: string;
  /** Fase do projeto, ex: "descoberta" | "validacao" | "implementacao". */
  categoria: string;
  opcoes: Choice[];
}

/** Estado final possível de uma run. */
export type RunStatus =
  | "em_andamento"
  | "sucesso"
  | "sucesso_parcial"
  | "fracasso";

/** Estado completo de uma partida em andamento. */
export interface GameState {
  capacidade: number;
  contextoAtualId: string;
  historico: { contextoId: string; escolhaId: string }[];
  flags: Record<string, boolean>;
  rodada: number;
  status: RunStatus;
}

/**
 * Resultado calculado de resolver uma escolha (antes de virar novo GameState).
 * Separa o "cálculo" da "aplicação" para facilitar testes e depuração.
 */
export interface Outcome {
  /** Capacidade após aplicar custo + efeitos (nunca abaixo de 0). */
  novaCapacidade: number;
  /** Se o risco da escolha se concretizou nesta resolução. */
  falhouPorRisco: boolean;
  /** Flags resultantes após aplicar os efeitos da escolha. */
  flags: Record<string, boolean>;
  /** Próximo contexto conforme a escolha. */
  proximoContextoId: string;
}

/** Resumo de uma run encerrada — base para persistência/ranking. */
export interface RunResult {
  status: RunStatus;
  capacidadeFinal: number;
  rodadas: number;
  historico: GameState["historico"];
}
