// Loads recettes.json into Supabase.
// Usage (from the repo root): node --env-file=backend/.env scripts/seed.mjs
// Uses backend/node_modules, so run `npm install` in backend/ first.
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(new URL('../backend/package.json', import.meta.url))
const { createClient } = require('@supabase/supabase-js')
const ws = require('ws')

const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env
if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in backend/.env')
  process.exit(1)
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  realtime: { transport: ws }, // Node 20 has no built-in WebSocket
})
const recettes = JSON.parse(readFileSync(new URL('../recettes.json', import.meta.url), 'utf-8'))

// Skip if the table already has data, so running the seed twice does not duplicate recipes.
const { count, error: countError } = await supabase
  .from('recettes')
  .select('*', { count: 'exact', head: true })
if (countError) throw countError
if (count > 0) {
  console.log(`Table already contains ${count} recipes, nothing to do.`)
  process.exit(0)
}

// Let the database generate the ids.
const lignes = recettes.map(({ id, ...recette }) => recette)
const { error } = await supabase.from('recettes').insert(lignes)
if (error) throw error
console.log(`${lignes.length} recipes inserted.`)
