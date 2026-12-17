// Scales the number at the start of an ingredient ("250 g de farine" -> "375 g de farine").
// Text without a leading number ("Olives noires") is left unchanged.
export function adapterIngredient(
  ingredient: string,
  portionsInitiales: number,
  portionsVoulues: number,
): string {
  const correspondance = ingredient.match(/^(\d+(?:[.,]\d+)?)(.*)$/)
  if (!correspondance) return ingredient

  const quantite = Number(correspondance[1].replace(',', '.'))
  const nouvelleQuantite = (quantite * portionsVoulues) / portionsInitiales
  // Max 2 decimals, French decimal comma.
  const texte = String(Math.round(nouvelleQuantite * 100) / 100).replace('.', ',')
  return texte + correspondance[2]
}
