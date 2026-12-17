import { useEffect, useRef } from 'react'
import type { Recette } from '../types'
import { IconFermer } from './Icons'
import RecetteDetail from './RecetteDetail'

interface Props {
  // The recipe to show, or null when the pop-up is closed.
  recette: Recette | null
  onFermer: () => void
}

// The details of a recipe open in a native <dialog>: Escape and a click outside close it.
export default function DetailDialog({ recette, onFermer }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialogue = ref.current
    if (!dialogue) return
    if (recette && !dialogue.open) dialogue.showModal()
    if (!recette && dialogue.open) dialogue.close()
  }, [recette])

  return (
    <dialog
      ref={ref}
      className="dialogue dialogue-detail"
      aria-label={recette ? `Recette : ${recette.titre}` : 'Détail de la recette'}
      onClose={onFermer}
      onClick={(e) => {
        if (e.target === ref.current) onFermer()
      }}
    >
      {recette && (
        <div className="dialogue-contenu">
          <button type="button" className="icone dialogue-fermer" aria-label="Fermer" onClick={onFermer}>
            <IconFermer />
          </button>
          <RecetteDetail key={recette.id} recette={recette} />
        </div>
      )}
    </dialog>
  )
}
