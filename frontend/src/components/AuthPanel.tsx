import { useState, type FormEvent } from 'react'
import { supabase } from '../lib/supabase'
import { IconOeil, IconOeilBarre } from './Icons'

export default function AuthPanel() {
  const [emailSaisi, setEmailSaisi] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [afficherMotDePasse, setAfficherMotDePasse] = useState(false)
  const [inscription, setInscription] = useState(false)
  const [erreur, setErreur] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const [enCours, setEnCours] = useState(false)

  if (!supabase) {
    return (
      <p className="erreur" role="alert">
        Connexion indisponible : les clés Supabase ne sont pas configurées.
      </p>
    )
  }

  async function envoyer(event: FormEvent) {
    event.preventDefault()
    if (!supabase) return
    setErreur(null)
    setInfo(null)
    setEnCours(true)

    const identifiants = { email: emailSaisi.trim(), password: motDePasse }
    const { data, error } = inscription
      ? await supabase.auth.signUp(identifiants)
      : await supabase.auth.signInWithPassword(identifiants)

    setEnCours(false)
    if (error) {
      setErreur(
        error.message === 'Invalid login credentials'
          ? 'Email ou mot de passe incorrect.'
          : error.message,
      )
    } else if (inscription && !data.session) {
      // Supabase may require email confirmation before the first login.
      setInfo('Compte créé. Vérifiez votre email pour confirmer, puis connectez-vous.')
      setInscription(false)
    }
    // On success the session listener in App redirects to the dashboard.
  }

  return (
    <form className="formulaire" onSubmit={envoyer}>
      <h2>{inscription ? 'Créer un compte' : 'Connexion'}</h2>
      <p className="aide-form">
        {inscription
          ? 'Un compte permet d’ajouter vos propres recettes.'
          : 'Connectez-vous pour ajouter des recettes à votre carnet.'}
      </p>

      <label>
        Email
        <input
          type="email"
          autoComplete="email"
          required
          value={emailSaisi}
          onChange={(e) => setEmailSaisi(e.target.value)}
        />
      </label>

      <label>
        Mot de passe
        <span className="champ-mdp">
          <input
            type={afficherMotDePasse ? 'text' : 'password'}
            autoComplete={inscription ? 'new-password' : 'current-password'}
            minLength={6}
            required
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
          />
          <button
            type="button"
            className="icone"
            aria-label={afficherMotDePasse ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
            aria-pressed={afficherMotDePasse}
            onClick={() => setAfficherMotDePasse(!afficherMotDePasse)}
          >
            {afficherMotDePasse ? <IconOeilBarre /> : <IconOeil />}
          </button>
        </span>
        {inscription && <span className="aide">6 caractères minimum.</span>}
      </label>

      {erreur && (
        <p className="erreur" role="alert">
          {erreur}
        </p>
      )}
      {info && (
        <p className="info" role="status">
          {info}
        </p>
      )}

      <button type="submit" className="bouton" disabled={enCours}>
        {enCours ? 'Patientez…' : inscription ? 'Créer mon compte' : 'Se connecter'}
      </button>
      <button type="button" className="lien" onClick={() => setInscription(!inscription)}>
        {inscription ? 'Déjà un compte ? Se connecter' : 'Pas de compte ? Créer un compte'}
      </button>
    </form>
  )
}
