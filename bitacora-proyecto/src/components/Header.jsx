import { supabase } from '../supabaseClient'
import { formatoDiaLargo } from '../lib/format'

export default function Header({ perfil, vista, onCambiarVista, onNuevaEntrada }) {
  return (
    <header className="header">
      <div className="header-top">
        <div className="header-info">
          <h1 className="header-titulo">BITÁCORA DE PROYECTO</h1>
          <p className="header-fecha">{formatoDiaLargo(new Date())}</p>
        </div>
        <div className="header-usuario">
          <span className="header-nombre">{perfil?.nombre || '…'}</span>
          <button
            type="button"
            className="btn-secundario btn-salir"
            onClick={() => supabase.auth.signOut()}
          >
            Salir
          </button>
        </div>
      </div>

      <nav className="header-tabs" aria-label="Secciones">
        <button
          type="button"
          className={`tab ${vista === 'bitacora' ? 'tab-activa' : ''}`}
          onClick={() => onCambiarVista('bitacora')}
        >
          Bitácora
        </button>
        <button
          type="button"
          className={`tab ${vista === 'auditoria' ? 'tab-activa' : ''}`}
          onClick={() => onCambiarVista('auditoria')}
        >
          Auditoría
        </button>
      </nav>

      <button
        type="button"
        className="btn-primario btn-ingresar"
        onClick={onNuevaEntrada}
      >
        + Ingresar información
      </button>
    </header>
  )
}
