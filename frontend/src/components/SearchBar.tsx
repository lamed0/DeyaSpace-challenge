import { IconRecherche } from './Icons'

interface Props {
  valeur: string
  onChange: (valeur: string) => void
}

export default function SearchBar({ valeur, onChange }: Props) {
  return (
    <div className="recherche">
      <IconRecherche />
      <input
        type="search"
        placeholder="Rechercher une recette par titre"
        aria-label="Rechercher une recette par titre"
        value={valeur}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}
