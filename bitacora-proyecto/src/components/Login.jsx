import { useState } from 'react'
import { supabase } from '../supabaseClient'
import { useToast } from './Toast'

// Traduce errores crudos de Supabase a mensajes legibles en español.
function traducirError(msg) {
  if (!msg) return 'Ocurrió un error. Intenta de nuevo.'
  const m = msg.toLowerCase()
  if (m.includes('invalid login credentials')) return 'Email o contraseña incorrectos.'
  if (m.includes('user already registered')) return 'Ya existe una cuenta con ese email.'
  if (m.includes('password should be at least')) return 'La contraseña debe tener al menos 6 caracteres.'
  if (m.includes('unable to validate email')) return 'El email no es válido.'
  if (m.includes('email not confirmed')) return 'Debes confirmar tu email antes de ingresar.'
  return 'No se pudo completar la acción. Revisa los datos e intenta de nuevo.'
}

export default function Login() {
  const toast = useToast()
  const [modo, setModo] = useState('login') // 'login' | 'registro'
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [cargando, setCargando] = useState(false)
  const [aviso, setAviso] = useState('')

  const esRegistro = modo === 'registro'

  async function enviar(e) {
    e.preventDefault()
    setAviso('')
    if (esRegistro && !nombre.trim()) {
      setAviso('Ingresa tu nombre completo.')
      return
    }
    setCargando(true)
    try {
      if (esRegistro) {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { nombre: nombre.trim() } }
        })
        if (error) throw error
        // Si el proyecto exige confirmación por email, no habrá sesión activa.
        if (!data.session) {
          setAviso(
            'Cuenta creada. Si tu equipo activó la confirmación por email, ' +
            'revisa tu correo para confirmar antes de ingresar.'
          )
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password
        })
        if (error) throw error
      }
    } catch (err) {
      toast(traducirError(err.message), 'error')
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="login-pantalla">
      <div className="login-tarjeta">
        <h1 className="login-titulo">BITÁCORA DE PROYECTO</h1>
        <p className="login-subtitulo">
          {esRegistro ? 'Crea tu cuenta para el equipo' : 'Ingresa con tu cuenta'}
        </p>

        <form onSubmit={enviar} className="login-form">
          {esRegistro && (
            <label className="campo">
              <span>Nombre completo</span>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                autoComplete="name"
                required
              />
            </label>
          )}

          <label className="campo">
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </label>

          <label className="campo">
            <span>Contraseña</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={esRegistro ? 'new-password' : 'current-password'}
              minLength={6}
              required
            />
          </label>

          {aviso && <p className="login-aviso">{aviso}</p>}

          <button type="submit" className="btn-primario btn-bloque" disabled={cargando}>
            {cargando ? 'Procesando…' : esRegistro ? 'Crear cuenta' : 'Iniciar sesión'}
          </button>
        </form>

        <button
          type="button"
          className="btn-enlace"
          onClick={() => {
            setModo(esRegistro ? 'login' : 'registro')
            setAviso('')
          }}
        >
          {esRegistro
            ? '¿Ya tienes cuenta? Inicia sesión'
            : '¿Primera vez? Crea tu cuenta'}
        </button>
      </div>
    </div>
  )
}
