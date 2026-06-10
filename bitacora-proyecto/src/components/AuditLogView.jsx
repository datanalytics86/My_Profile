import { useEffect, useState, useCallback, useRef } from 'react'
import { supabase } from '../supabaseClient'
import { formatoLog } from '../lib/format'
import { useToast } from './Toast'

const PAGINA = 50

// Construye la línea de texto de un evento del log.
function linea(ev) {
  const d = ev.detalle || {}
  const partes = [`[${formatoLog(ev.ocurrido_en)}]`, ev.accion]
  if (ev.usuario_nombre) partes.push(ev.usuario_nombre)

  if (ev.accion === 'NUEVA_ENTRADA') {
    if (d.tipo) partes.push(d.tipo)
    if (d.area) partes.push(d.area)
    if (d.descripcion) partes.push(`"${d.descripcion}…"`)
  } else if (ev.accion === 'NUEVO_COMENTARIO') {
    if (d.texto) partes.push(`"${d.texto}…"`)
  } else if (ev.accion === 'ARCHIVO_SUBIDO') {
    if (d.nombre_original) partes.push(d.nombre_original)
    if (d.es_foto !== undefined) partes.push(d.es_foto ? 'foto' : 'adjunto')
  }
  return partes.join(' · ')
}

export default function AuditLogView() {
  const toast = useToast()
  const [eventos, setEventos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [cargandoMas, setCargandoMas] = useState(false)
  const [hayMas, setHayMas] = useState(false)
  const offsetRef = useRef(0)

  const cargar = useCallback(async (reset) => {
    const desde = reset ? 0 : offsetRef.current
    if (reset) setCargando(true)
    else setCargandoMas(true)
    try {
      const { data, error } = await supabase
        .from('audit_log')
        .select('*')
        .order('ocurrido_en', { ascending: false })
        .range(desde, desde + PAGINA - 1)
      if (error) throw error
      const lote = data || []
      setEventos((prev) => (reset ? lote : [...prev, ...lote]))
      offsetRef.current = desde + lote.length
      setHayMas(lote.length === PAGINA)
    } catch (err) {
      console.error(err)
      toast('No se pudo cargar el log de auditoría.', 'error')
    } finally {
      setCargando(false)
      setCargandoMas(false)
    }
  }, [toast])

  useEffect(() => {
    cargar(true)
  }, [cargar])

  return (
    <div className="auditoria">
      <p className="auditoria-titulo">LOG DE AUDITORÍA · solo lectura</p>
      <div className="terminal">
        {cargando ? (
          <p className="terminal-linea">Cargando…</p>
        ) : eventos.length === 0 ? (
          <p className="terminal-linea">— sin eventos —</p>
        ) : (
          eventos.map((ev) => (
            <p key={ev.id} className="terminal-linea">{linea(ev)}</p>
          ))
        )}
      </div>

      {hayMas && (
        <button
          type="button"
          className="btn-secundario btn-bloque"
          onClick={() => cargar(false)}
          disabled={cargandoMas}
        >
          {cargandoMas ? 'Cargando…' : 'Cargar más'}
        </button>
      )}
    </div>
  )
}
