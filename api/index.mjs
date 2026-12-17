// Vercel function: every /api/... request is handled by the NestJS app (built into backend/dist).
import { obtenirServeur } from '../backend/dist/serverless.js'

export default async function handler(req, res) {
  const serveur = await obtenirServeur()
  return serveur(req, res)
}
