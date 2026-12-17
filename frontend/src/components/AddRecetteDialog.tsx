import { useEffect, useRef } from 'react'
import type { Recette } from '../types'
import { IconFermer } from './Icons'
import RecetteForm from './RecetteForm'

interface Props {
  ouvert: boolean
  token: string
  onFermer: () => void
  onAjoutee: (recette: Recette) => void
}

// Native <dialog>: focus trap, Escape to close and the backdrop come for free.
export default function AddRecetteDialog({ ouvert, token, onFermer, onAjoutee }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialogue = ref.current
    if (!dialogue) return
    if (ouvert && !dialogue.open) dialogue.showModal()
    if (!ouvert && dialogue.open) dialogue.close()
  }, [ouvert])

  return (
    <dialog
      ref={ref}
      className="dialogue"
      aria-labelledby="titre-dialogue"
      onClose={onFermer}
      onClick={(e) => {
        // A click on the backdrop (the dialog element itself) closes it.
        if (e.target === ref.current) onFermer()
      }}
    >
      {/* The form is only mounted while open, so it starts empty each time. */}
      {ouvert && (
        <div className="dialogue-contenu">
          <header className="dialogue-tete">
            <h2 id="titre-dialogue">Ajouter une recette</h2>
            <button type="button" className="icone" aria-label="Fermer" onClick={onFermer}>
              <IconFermer />
            </button>
          </header>
          <RecetteForm token={token} onAjoutee={onAjoutee} onAnnuler={onFermer} />
        </div>
      )}
    </dialog>
  )
}
