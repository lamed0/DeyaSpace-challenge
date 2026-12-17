// Same field names as recettes.json and the Supabase table `recettes`.
export interface Recette {
  id: number;
  titre: string;
  categorie: string;
  temps_minutes: number;
  portions: number;
  ingredients: string[];
  etapes: string[];
}
