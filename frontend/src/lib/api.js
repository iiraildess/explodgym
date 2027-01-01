import { UNIDADES_FALLBACK } from "./fallback";

const DJANGO_URL = process.env.DJANGO_URL || "http://localhost:8000";

export async function getUnidades() {
  try {
    const res = await fetch(`${DJANGO_URL}/api/unidades/`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) return data;
    throw new Error("resposta vazia");
  } catch {
    return UNIDADES_FALLBACK;
  }
}

export function getUnidade(unidades, slug) {
  return unidades.find((u) => u.slug === slug) || unidades[0];
}
