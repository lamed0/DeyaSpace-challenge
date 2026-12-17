import { useState } from 'react'
import { adapterIngredient } from '../lib/portions'
import type { Recette } from '../types'
import { IconHorloge, IconMoins, IconPlus } from './Icons'

interface Props {
  recette: Recette
}

export default function RecetteDetail({ recette }: Props) {
  // The parent gives this component a `key`, so the choice resets for each recipe.
  const [portions, setPortions] = useState(recette.portions)
  const modifie = portions !== recette.portions

  return (
    <article className="detail">
      <header className="detail-tete">
        <span className="etiquette">{recette.categorie}</span>
        <h2>{recette.titre}</h2>
        <p className="detail-meta">
          <IconHorloge size={16} /> {recette.temps_minutes} min
        </p>
      </header>

      <section aria-labelledby="titre-ingredients">
        <div className="detail-ligne">
          <h3 id="titre-ingredients">Ingrédients</h3>
          <div className="stepper" role="group" aria-label="Nombre de personnes">
            <button
              type="button"
              aria-label="Une personne de moins"
              disabled={portions <= 1}
              onClick={() => setPortions(portions - 1)}
            >
              <IconMoins size={16} />
            </button>
            <output aria-live="polite">
              {portions} {portions > 1 ? 'personnes' : 'personne'}
            </output>
            <button type="button" aria-label="Une personne de plus" onClick={() => setPortions(portions + 1)}>
              <IconPlus size={16} />
            </button>
          </div>
        </div>
        {modifie && (
          <p className="detail-note">
            Quantités adaptées pour {portions} {portions > 1 ? 'personnes' : 'personne'} (recette
            d'origine : {recette.portions}).{' '}
            <button type="button" className="lien" onClick={() => setPortions(recette.portions)}>
              Revenir à {recette.portions}
            </button>
          </p>
        )}
        <ul className="ingredients">
          {recette.ingredients.map((ingredient, index) => (
            <li key={index}>{adapterIngredient(ingredient, recette.portions, portions)}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="titre-etapes">
        <h3 id="titre-etapes">Étapes</h3>
        <ol className="etapes">
          {recette.etapes.map((etape, index) => (
            <li key={index}>{etape}</li>
          ))}
        </ol>
      </section>
    </article>
  )
}
