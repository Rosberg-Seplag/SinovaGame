/** Barra de Capacidade — recurso central do jogo. */

import { CAPACIDADE_INICIAL } from "@/engine/gameEngine";

export function CapacityBar({ value }: { value: number }) {
  const pct = Math.max(
    0,
    Math.min(100, Math.round((value / CAPACIDADE_INICIAL) * 100)),
  );

  return (
    <div>
      <div className="mb-1 flex justify-between text-sm">
        <span>Capacidade</span>
        <span>{value}</span>
      </div>
      <div
        className="h-3 w-full overflow-hidden rounded bg-black/10"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={CAPACIDADE_INICIAL}
      >
        <div
          className="h-full bg-current transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
