import { CATEGORIES } from '../types'

interface Props {
  categorie: string | null
  // Number of recipes per category, plus the total under "Tout".
  comptes: Record<string, number>
  onChange: (categorie: string | null) => void
}

export default function CategoryFilter({ categorie, comptes, onChange }: Props) {
  return (
    <div className="categories" role="group" aria-label="Filtrer par catégorie">
      {([null, ...CATEGORIES] as const).map((nom) => {
        const actif = nom === categorie
        return (
          <button
            key={nom ?? 'tout'}
            type="button"
            className={actif ? 'chip actif' : 'chip'}
            aria-pressed={actif}
            onClick={() => onChange(nom)}
          >
            {nom ?? 'Tout'}
            <span className="chip-compte">{comptes[nom ?? 'tout'] ?? 0}</span>
          </button>
        )
      })}
    </div>
  )
}
