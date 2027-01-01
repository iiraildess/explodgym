import { UNIDADES_FALLBACK } from "./fallback";

export async function getUnidades() {
  return UNIDADES_FALLBACK;
}

export function getUnidade(unidades, slug) {
  return unidades.find((u) => u.slug === slug) || unidades[0];
}
