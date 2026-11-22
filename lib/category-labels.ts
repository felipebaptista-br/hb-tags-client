export const categoryLabelBySlug: Record<string, string> = {
  pet: "Pet",
  elderly: "Idosos",
  neurodivergent: "Neurodivergentes",
}

export function getCategoryLabel(slug: string, fallback?: string): string {
  return categoryLabelBySlug[slug] ?? fallback ?? slug
}
