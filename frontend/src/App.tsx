import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { Navigate, Route, Routes } from 'react-router-dom'
import { supabase } from './lib/supabase'
import DashboardPage from './pages/DashboardPage'
import LoginPage from './pages/LoginPage'

export default function App() {
  const [session, setSession] = useState<Session | null>(null)
  // False until Supabase has told us whether a session already exists (page reload).
  // A visitor can browse the dashboard without an account (read-only). Kept for the browser tab.
  const [visiteur, setVisiteur] = useState(() => sessionStorage.getItem('visiteur') === 'oui')
  const [sessionVerifiee, setSessionVerifiee] = useState(!supabase)

  // Follows login / logout and restores the session after a reload.
  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setSessionVerifiee(true)
    })
    const { data } = supabase.auth.onAuthStateChange((_event, nouvelleSession) =>
      setSession(nouvelleSession),
    )
    return () => data.subscription.unsubscribe()
  }, [])

  function continuerEnVisiteur() {
    sessionStorage.setItem('visiteur', 'oui')
    setVisiteur(true)
  }

  function quitterModeVisiteur() {
    sessionStorage.removeItem('visiteur')
    setVisiteur(false)
  }

  if (!sessionVerifiee) return <p className="chargement">Chargement…</p>

  return (
    <Routes>
      {/* Logged in users and visitors go straight to the dashboard. */}
      <Route
        path="/login"
        element={
          session || visiteur ? (
            <Navigate to="/" replace />
          ) : (
            <LoginPage onVisiteur={continuerEnVisiteur} />
          )
        }
      />
      {/* Needs a session or visitor mode. Without a session, adding recipes is disabled. */}
      <Route
        path="/"
        element={
          session || visiteur ? (
            <DashboardPage session={session} onQuitterVisiteur={quitterModeVisiteur} />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
