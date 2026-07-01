import { describe, it, expect } from "vitest";

import { makeChoice, createInitialState } from "./gameEngine";
import { createRng } from "./rng";
import { Choice } from "./types";

const contexto = "inicio";

function choice(overrides: Partial<Choice> = {}): Choice {
  return {
    id: "c1",
    texto: "escolha",
    custoCapacidade: 20,
    risco: 0,
    efeitos: { capacidade: 0 },
    proximoContextoId: "proximo",
    ...overrides,
  };
}

describe("makeChoice", () => {
  it("debita o custo da capacidade e avança a rodada", () => {
    const state = createInitialState(contexto); // capacidade 100
    const next = makeChoice(state, choice({ custoCapacidade: 30 }), createRng(1));

    expect(next.capacidade).toBe(70);
    expect(next.rodada).toBe(1);
    expect(next.contextoAtualId).toBe("proximo");
    expect(next.historico).toEqual([{ contextoId: "inicio", escolhaId: "c1" }]);
    expect(next.status).toBe("em_andamento");
  });

  it("marca fracasso quando a capacidade chega a zero", () => {
    const state = createInitialState(contexto);
    const next = makeChoice(state, choice({ custoCapacidade: 100 }), createRng(1));

    expect(next.capacidade).toBe(0);
    expect(next.status).toBe("fracasso");
  });

  it('marca sucesso quando o proximo contexto é "FIM"', () => {
    const state = createInitialState(contexto);
    const next = makeChoice(
      state,
      choice({ custoCapacidade: 10, proximoContextoId: "FIM" }),
      createRng(1),
    );

    expect(next.status).toBe("sucesso");
  });

  it("aplica flags dos efeitos", () => {
    const state = createInitialState(contexto);
    const next = makeChoice(
      state,
      choice({ efeitos: { capacidade: 0, flags: { investigou: true } } }),
      createRng(1),
    );

    expect(next.flags.investigou).toBe(true);
  });

  it("é determinístico com a mesma seed", () => {
    const state = createInitialState(contexto);
    const c = choice({ risco: 0.5 });
    const a = makeChoice(state, c, createRng(42));
    const b = makeChoice(state, c, createRng(42));

    expect(a).toEqual(b);
  });

  it("não altera o estado se a run já terminou", () => {
    const done = { ...createInitialState(contexto), status: "sucesso" as const };
    const next = makeChoice(done, choice(), createRng(1));

    expect(next).toBe(done);
  });
});
