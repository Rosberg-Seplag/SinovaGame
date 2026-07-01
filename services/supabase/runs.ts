/**
 * Persistência de runs. STUB — adiado no MVP.
 * Ver schema `runs` na arquitetura v0.2 (§8).
 */

import { RunResult } from "@/engine/types";
import { getSupabase } from "./client";

/** Salva uma run encerrada. No-op se o Supabase não estiver configurado. */
export async function saveRun(result: RunResult): Promise<void> {
  const supabase = getSupabase();
  if (!supabase) return;

  // TODO: wire Supabase
  // await supabase.from("runs").insert({
  //   status: result.status,
  //   capacidade_final: result.capacidadeFinal,
  //   rodadas: result.rodadas,
  //   historico: result.historico,
  // });
  void result;
}
