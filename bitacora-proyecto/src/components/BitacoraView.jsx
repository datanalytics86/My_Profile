import { useEffect, useState, useCallback, useRef } from 'react'
import { supabase } from '../supabaseClient'
import { formatoDiaLargo, claveDia } from '../lib/format'
import EntryCard from './EntryCard'
import { useToast } from './Toast'

const PAGINA = 30

const SELECT =
  '*, profiles(nombre), comentarios(*, profiles(nombre)), archivos(*)'

export default function BitacoraView({ usuario, refresco }) {
  const toast = useToast()
  const [entradas, setEntradas] = useState([])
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
        .from('entradas')
        .select(SELECT)
        .order('created_at', { ascending: false })
        .range(desde, desde + PAGINA - 1)
      if (error) throw error

      const lote = data || []
      // Ordenar comentarios ascendente dentro de cada entrada.
      lote.forEach((e) => {
        if (e.comentarios) {
          e.comentarios.sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
        }
      })

      setEntradas((prev) => (reset ? lote : [...prev, ...lote]))
      offsetRef.current = desde + lote.length
      setHayMas(lote.length === PAGINA)
    } catch (err) {
      console.error(err)
      toast('No se pudo cargar la bitácora.', 'error')
    } finally {
      setCargando(false)
      setCargandoMas(false)
    }
  }, [toast])

  // Carga inicial y recarga cuando se crea una entrada (refresco).
  useEffect(() => {
    cargar(true)
  }, [cargar, refresco])

  // Recargar al volver a la pestaña (red de seguridad si Realtime falla).
  useEffect(() => {
    function onVisible() {
      if (document.visibilityState === 'visible') cargar(true)
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => document.removeEventListener('visibilitychange', onVisible)
  }, [cargar])

  // Realtime: nuevas entradas y comentarios. Degradación silenciosa si falla.
  useEffect(() => {
    let canal
    try {
      canal = supabase
        .channel('bitacora-cambios')
        .on(
          'postgres_changes',
          { event: 'INSERT', schema: 'public', table: 'entradas' },
          () => cargar(true)
        )
        .on(
          'postgres_changes',
          { event: 'INSERT', schema: 'public', table: 'comentarios' },
          (payload) => recargarEntrada(payload.new.entrada_id)
        )
        .subscribe()
    } catch (e) {
      console.warn('Realtime no disponible:', e)
    }
    return () => {
      if (canal) supabase.removeChannel(canal)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Recargar una sola entrada (p. ej. cuando llega un comentario nuevo).
  const recargarEntrada = useCallback(async (entradaId) => {
    const { data, error } = await supabase
      .from('entradas')
      .select(SELECT)
      .eq('id', entradaId)
      .maybeSingle()
    if (error || !data) return
    if (data.comentarios) {
      data.comentarios.sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
    }
    setEntradas((prev) => prev.map((e) => (e.id === entradaId ? data : e)))
  }, [])

  if (cargando) {
    return <p className="estado-cargando">Cargando bitácora…</p>
  }

  if (entradas.length === 0) {
    return (
      <div className="estado-vacio">
        <p>Aún no hay entradas en la bitácora.</p>
        <p>Usa <strong>“+ Ingresar información”</strong> para registrar la primera.</p>
      </div>
    )
  }

  // Agrupar por día respetando el orden descendente.
  const grupos = []
  let actual = null
  for (const e of entradas) {
    const k = claveDia(e.created_at)
    if (!actual || actual.clave !== k) {
      actual = { clave: k, fecha: e.created_at, items: [] }
      grupos.push(actual)
    }
    actual.items.push(e)
  }

  return (
    <div className="bitacora">
      {grupos.map((g) => (
        <section key={g.clave} className="dia-grupo">
          <h2 className="dia-encabezado">{formatoDiaLargo(g.fecha)}</h2>
          {g.items.map((e) => (
            <EntryCard
              key={e.id}
              entrada={e}
              usuario={usuario}
              onComentarioCreado={() => recargarEntrada(e.id)}
            />
          ))}
        </section>
      ))}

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
