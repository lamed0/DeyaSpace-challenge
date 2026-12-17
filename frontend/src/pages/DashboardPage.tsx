import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { chargerRecettes } from '../api/recettes'
import AddRecetteDialog from '../components/AddRecetteDialog'
import CategoryFilter from '../components/CategoryFilter'
import { IconCheck, IconPlus } from '../components/Icons'
import DetailDialog from '../components/DetailDialog'
import RecetteList, { RecetteListSkeleton } from '../components/RecetteList'
import SearchBar from '../components/SearchBar'
import { supabase } from '../lib/supabase'
import type { Recette } from '../types'

interface Props {
  // null = visitor: can read recipes but not add any.
  session: Session | null
  onQuitterVisiteur: () => void
}

export default function DashboardPage({ session, onQuitterVisiteur }: Props) {
  const [recettes, setRecettes] = useState<Recette[]>([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState<string | null>(null)
  const [termeRecherche, setTermeRecherche] = useState('')
  const [categorie, setCategorie] = useState<string | null>(null)
  const [selectionId, setSelectionId] = useState<number | null>(null)
  const [dialogueOuvert, setDialogueOuvert] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  function charger() {
    setChargement(true)
    setErreur(null)
    chargerRecettes()
      .then(setRecettes)
      .catch(() => setErreur('Impossible de charger les recettes. Le serveur est-il lancé ?'))
      .finally(() => setChargement(false))
  }

  useEffect(charger, [])

  // The confirmation message disappears by itself.
  useEffect(() => {
    if (!message) return
    const minuteur = setTimeout(() => setMessage(null), 3500)
    return () => clearTimeout(minuteur)
  }, [message])

  const terme = termeRecherche.trim().toLowerCase()
  const recettesRecherchees = recettes.filter((recette) => recette.titre.toLowerCase().includes(terme))
  // Title search ("cr" keeps "Crêpes") combined with the category filter.
  const recettesFiltrees = recettesRecherchees.filter(
    (recette) => categorie === null || recette.categorie === categorie,
  )

  // Counts follow the search, so the chips show what each filter would give.
  const comptes: Record<string, number> = { tout: recettesRecherchees.length }
  for (const recette of recettesRecherchees) {
    comptes[recette.categorie] = (comptes[recette.categorie] ?? 0) + 1
  }

  const recetteSelectionnee = recettes.find((recette) => recette.id === selectionId)

  function recetteAjoutee(recette: Recette) {
    setRecettes([...recettes, recette])
    setTermeRecherche('')
    setCategorie(null)
    setDialogueOuvert(false)
    setMessage(`« ${recette.titre} » a été ajoutée.`)
  }

  function reinitialiserFiltres() {
    setTermeRecherche('')
    setCategorie(null)
  }

  return (
    <>
      <a className="lien-evitement" href="#contenu">
        Aller au contenu
      </a>

      {/* The app fills the screen: only the list and the details scroll, never the page. */}
      <div className="app">
      <header className="entete">
        <div className="conteneur entete-contenu">
          <span className="marque">Carnet de recettes</span>
          <div className="entete-actions">
            {session ? (
              <>
                <span className="utilisateur">{session.user.email}</span>
                <button type="button" className="bouton-secondaire" onClick={() => supabase?.auth.signOut()}>
                  Se déconnecter
                </button>
              </>
            ) : (
              <>
                <span className="badge-visiteur">Visiteur</span>
                <button type="button" className="bouton-secondaire" onClick={onQuitterVisiteur}>
                  Se connecter
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main id="contenu" className="conteneur">
        <div className="titre-page">
          <div>
            <h1>Mon carnet de recettes</h1>
            <p className="sous-titre">
              {chargement
                ? 'Chargement…'
                : `${recettes.length} ${recettes.length > 1 ? 'recettes' : 'recette'} dans le carnet`}
            </p>
          </div>
          {session ? (
            <button type="button" className="bouton" onClick={() => setDialogueOuvert(true)}>
              <IconPlus size={18} /> Ajouter une recette
            </button>
          ) : (
            <p className="note-visiteur">Connectez-vous pour ajouter une recette.</p>
          )}
        </div>

        <div className="mise-en-page">
          <section className="colonne-liste" aria-label="Liste des recettes">
            <div className="barre-outils">
              <SearchBar valeur={termeRecherche} onChange={setTermeRecherche} />
              <CategoryFilter categorie={categorie} comptes={comptes} onChange={setCategorie} />
            </div>

            {chargement && <RecetteListSkeleton />}
            {erreur && (
              <div className="etat-vide" role="alert">
                <p>{erreur}</p>
                <button type="button" className="bouton-secondaire" onClick={charger}>
                  Réessayer
                </button>
              </div>
            )}
            {!chargement && !erreur && (
              <RecetteList
                recettes={recettesFiltrees}
                selectionId={selectionId}
                onSelect={setSelectionId}
                filtreActif={terme !== '' || categorie !== null}
                onReinitialiser={reinitialiserFiltres}
              />
            )}
          </section>
        </div>
      </main>
      </div>

      <DetailDialog recette={recetteSelectionnee ?? null} onFermer={() => setSelectionId(null)} />

      {session && (
        <AddRecetteDialog
          ouvert={dialogueOuvert}
          token={session.access_token}
          onFermer={() => setDialogueOuvert(false)}
          onAjoutee={recetteAjoutee}
        />
      )}

      {message && (
        <div className="toast" role="status">
          <IconCheck size={18} /> {message}
        </div>
      )}
    </>
  )
}
