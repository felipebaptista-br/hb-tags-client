export const categoryLabelBySlug: Record<string, string> = {
  adult: "Adultos",
  elderly: "Idosos",
  athlete: "Esportistas",
  child: "Crianças",
  neurodivergent: "Neurodivergentes",
  pet: "Pet",
}

export function getCategoryLabel(slug: string, fallback?: string): string {
  return categoryLabelBySlug[slug] ?? fallback ?? slug
}
