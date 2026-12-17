import AuthPanel from '../components/AuthPanel'

interface Props {
  onVisiteur: () => void
}

export default function LoginPage({ onVisiteur }: Props) {
  return (
    <div className="connexion">
      <aside className="connexion-presentation">
        <p className="marque">Carnet de recettes</p>
        <h1>Vos recettes, au même endroit</h1>
        <p>
          Cherchez une recette par son titre, filtrez par entrée, plat ou dessert, et adaptez les
          quantités au nombre de personnes à table.
        </p>
      </aside>

      <main className="connexion-formulaire">
        <AuthPanel />
        <div className="separateur">
          <span>ou</span>
        </div>
        <button type="button" className="bouton-secondaire plein" onClick={onVisiteur}>
          Continuer en visiteur
        </button>
        <p className="aide-form centre">Les visiteurs consultent les recettes sans pouvoir en ajouter.</p>
      </main>
    </div>
  )
}
