/**
 * Carrega o "deck" do jogo a partir de `data/`.
 *
 * Como o conteúdo é consumido também no client (store Zustand), não usamos
 * `fs`: os contextos são importados estaticamente e agregados aqui. Para
 * adicionar conteúdo, crie o JSON em `data/contextos/` e registre-o na lista
 * `contextModules` abaixo.
 *
 * NOTE: hoje só há contextos placeholder — substituir pelos 8–12 reais.
 */

import { GameContext } from "@/engine/types";

import inicio from "@/data/contextos/01-inicio.json";
import validacao from "@/data/contextos/02-validacao.json";

const contextModules: unknown[] = [inicio, validacao];

/** Contexto onde toda run começa. */
export const INITIAL_CONTEXT_ID = "inicio";

/** Devolve todos os contextos disponíveis, tipados. Tolerante a lista vazia. */
export function loadContexts(): GameContext[] {
  return contextModules as GameContext[];
}
