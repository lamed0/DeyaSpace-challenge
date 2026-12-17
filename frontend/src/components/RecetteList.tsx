import type { Recette } from '../types'
import { IconHorloge, IconPersonnes } from './Icons'

interface Props {
  recettes: Recette[]
  selectionId: number | null
  onSelect: (id: number) => void
  // True when a search or a filter is active (changes the empty message).
  filtreActif: boolean
  onReinitialiser: () => void
}

export function RecetteListSkeleton() {
  return (
    <ul className="liste" aria-busy="true" aria-label="Chargement des recettes">
      {[0, 1, 2, 3].map((i) => (
        <li key={i} className="carte squelette" />
      ))}
    </ul>
  )
}

export default function RecetteList({
  recettes,
  selectionId,
  onSelect,
  filtreActif,
  onReinitialiser,
}: Props) {
  if (recettes.length === 0) {
    return (
      <div className="etat-vide">
        <p>{filtreActif ? 'Aucune recette ne correspond à votre recherche.' : 'Aucune recette pour le moment.'}</p>
        {filtreActif && (
          <button type="button" className="bouton-secondaire" onClick={onReinitialiser}>
            Effacer les filtres
          </button>
        )}
      </div>
    )
  }

  return (
    <ul className="liste defilement">
      {recettes.map((recette) => {
        const actif = recette.id === selectionId
        return (
          <li key={recette.id}>
            <button
              type="button"
              className={actif ? 'carte actif' : 'carte'}
              aria-haspopup="dialog"
              onClick={() => onSelect(recette.id)}
            >
              <strong className="carte-titre">{recette.titre}</strong>
              <span className="carte-meta">
                <span>
                  <IconHorloge size={16} /> {recette.temps_minutes} min
                </span>
                <span>
                  <IconPersonnes size={16} /> {recette.portions} pers.
                </span>
              </span>
              <span className="etiquette">{recette.categorie}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
