import { useEffect, useState, useCallback } from 'react'
import { supabase } from './supabaseClient'
import Login from './components/Login'
import Header from './components/Header'
import BitacoraView from './components/BitacoraView'
import AuditLogView from './components/AuditLogView'
import EntryFormModal from './components/EntryFormModal'
import { ToastProvider } from './components/Toast'

export default function App() {
  const [session, setSession] = useState(null)
  const [perfil, setPerfil] = useState(null)
  const [cargandoSesion, setCargandoSesion] = useState(true)
  const [vista, setVista] = useState('bitacora') // 'bitacora' | 'auditoria'
  const [modalAbierto, setModalAbierto] = useState(false)
  // Contador que fuerza recarga de la bitácora tras crear una entrada.
  const [refresco, setRefresco] = useState(0)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setCargandoSesion(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  // Cargar el perfil del usuario logueado.
  useEffect(() => {
    if (!session?.user) {
      setPerfil(null)
      return
    }
    let activo = true
    supabase
      .from('profiles')
      .select('id, nombre')
      .eq('id', session.user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (activo) setPerfil(data || { id: session.user.id, nombre: session.user.email })
      })
    return () => { activo = false }
  }, [session])

  const onEntradaCreada = useCallback(() => {
    setModalAbierto(false)
    setRefresco((n) => n + 1)
    setVista('bitacora')
  }, [])

  if (cargandoSesion) {
    return <div className="centro-pantalla">Cargando…</div>
  }

  if (!session) {
    return (
      <ToastProvider>
        <Login />
      </ToastProvider>
    )
  }

  return (
    <ToastProvider>
      <div className="app">
        <Header
          perfil={perfil}
          vista={vista}
          onCambiarVista={setVista}
          onNuevaEntrada={() => setModalAbierto(true)}
        />
        <main className="contenido">
          {vista === 'bitacora' ? (
            <BitacoraView usuario={perfil} refresco={refresco} />
          ) : (
            <AuditLogView />
          )}
        </main>

        {modalAbierto && (
          <EntryFormModal
            usuario={perfil}
            onCerrar={() => setModalAbierto(false)}
            onCreada={onEntradaCreada}
          />
        )}
      </div>
    </ToastProvider>
  )
}
