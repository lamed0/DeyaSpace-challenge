// Same field names as recettes.json and the API.
export interface Recette {
  id: number
  titre: string
  categorie: string
  temps_minutes: number
  portions: number
  ingredients: string[]
  etapes: string[]
}

export type NouvelleRecette = Omit<Recette, 'id'>

export const CATEGORIES = ['Entrée', 'Plat', 'Dessert'] as const
