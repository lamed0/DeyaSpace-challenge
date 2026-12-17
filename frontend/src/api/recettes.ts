import type { NouvelleRecette, Recette } from '../types'

// By default the API lives on the same address as the site, under /api.
// VITE_API_URL is only needed if the API is hosted somewhere else.
const API_URL = `${import.meta.env.VITE_API_URL ?? ''}/api`

// Turns a failed response into a readable error message.
async function lireErreur(reponse: Response): Promise<string> {
  try {
    const corps = await reponse.json()
    const message = corps.message
    return Array.isArray(message) ? message.join(' ') : message
  } catch {
    return `Erreur ${reponse.status}`
  }
}

export async function chargerRecettes(): Promise<Recette[]> {
  const reponse = await fetch(`${API_URL}/recettes`)
  if (!reponse.ok) throw new Error(await lireErreur(reponse))
  return reponse.json()
}

// `token` is the Supabase session token; the API only accepts logged-in users.
export async function ajouterRecette(recette: NouvelleRecette, token: string): Promise<Recette> {
  const reponse = await fetch(`${API_URL}/recettes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(recette),
  })
  if (!reponse.ok) throw new Error(await lireErreur(reponse))
  return reponse.json()
}
