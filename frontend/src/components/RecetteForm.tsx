import { useState, type FormEvent } from 'react'
import { ajouterRecette } from '../api/recettes'
import { CATEGORIES, type Recette } from '../types'

interface Props {
  token: string
  onAjoutee: (recette: Recette) => void
  onAnnuler: () => void
}

// One item per line -> array of non-empty strings.
const lignes = (texte: string) =>
  texte
    .split('\n')
    .map((ligne) => ligne.trim())
    .filter((ligne) => ligne !== '')

export default function RecetteForm({ token, onAjoutee, onAnnuler }: Props) {
  const [titre, setTitre] = useState('')
  const [categorie, setCategorie] = useState<string>(CATEGORIES[1])
  const [temps, setTemps] = useState('30')
  const [portions, setPortions] = useState('4')
  const [ingredients, setIngredients] = useState('')
  const [etapes, setEtapes] = useState('')
  const [erreurTitre, setErreurTitre] = useState<string | null>(null)
  const [erreur, setErreur] = useState<string | null>(null)
  const [envoiEnCours, setEnvoiEnCours] = useState(false)

  async function envoyer(event: FormEvent) {
    event.preventDefault()
    setErreur(null)

    // Empty title: show an error and do not save.
    if (titre.trim() === '') {
      setErreurTitre('Le titre est obligatoire.')
      return
    }
    setErreurTitre(null)

    setEnvoiEnCours(true)
    try {
      const recette = await ajouterRecette(
        {
          titre: titre.trim(),
          categorie,
          temps_minutes: Number(temps),
          portions: Number(portions),
          ingredients: lignes(ingredients),
          etapes: lignes(etapes),
        },
        token,
      )
      onAjoutee(recette)
    } catch (e) {
      setErreur(e instanceof Error ? e.message : "Impossible d'ajouter la recette.")
    } finally {
      setEnvoiEnCours(false)
    }
  }

  return (
    <form className="formulaire" onSubmit={envoyer} noValidate>
      <label>
        Titre
        <input
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
          aria-invalid={erreurTitre !== null}
          aria-describedby={erreurTitre ? 'erreur-titre' : undefined}
          autoFocus
        />
        {erreurTitre && (
          <span id="erreur-titre" className="erreur-champ" role="alert">
            {erreurTitre}
          </span>
        )}
      </label>

      <div className="trois-colonnes">
        <label>
          Catégorie
          <select value={categorie} onChange={(e) => setCategorie(e.target.value)}>
            {CATEGORIES.map((nom) => (
              <option key={nom}>{nom}</option>
            ))}
          </select>
        </label>
        <label>
          Temps (min)
          <input type="number" min={1} value={temps} onChange={(e) => setTemps(e.target.value)} />
        </label>
        <label>
          Portions
          <input
            type="number"
            min={1}
            value={portions}
            onChange={(e) => setPortions(e.target.value)}
          />
        </label>
      </div>

      <label>
        Ingrédients
        <span className="aide">Un par ligne, par exemple « 250 g de farine ».</span>
        <textarea rows={4} value={ingredients} onChange={(e) => setIngredients(e.target.value)} />
      </label>

      <label>
        Étapes
        <span className="aide">Une par ligne.</span>
        <textarea rows={4} value={etapes} onChange={(e) => setEtapes(e.target.value)} />
      </label>

      {erreur && (
        <p className="erreur" role="alert">
          {erreur}
        </p>
      )}

      <div className="actions">
        <button type="button" className="bouton-secondaire" onClick={onAnnuler}>
          Annuler
        </button>
        <button type="submit" className="bouton" disabled={envoiEnCours}>
          {envoiEnCours ? 'Enregistrement…' : 'Enregistrer la recette'}
        </button>
      </div>
    </form>
  )
}
