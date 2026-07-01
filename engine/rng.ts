/**
 * Aleatoriedade seedável e testável.
 *
 * A engine nunca chama `Math.random()` diretamente — recebe uma função `Rng`
 * injetada. Em produção usamos uma seed baseada no relógio; em testes usamos
 * uma seed fixa para resultados determinísticos.
 */

/** Uma fonte de aleatoriedade: retorna um float em [0, 1). */
export type Rng = () => number;

/**
 * mulberry32 — PRNG pequeno, rápido e determinístico a partir de uma seed.
 * https://en.wikipedia.org/wiki/List_of_random_number_generators#Counter-based_generators
 */
export function createRng(seed: number): Rng {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** RNG "de produção" com seed baseada no tempo atual. */
export function defaultRng(): Rng {
  return createRng(Date.now() >>> 0);
}
