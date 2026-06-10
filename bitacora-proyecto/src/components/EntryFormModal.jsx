import { useEffect, useState, useRef } from 'react'
import { supabase, BUCKET } from '../supabaseClient'
import { comprimirImagen, sanitizarNombre } from '../lib/imageCompress'
import { formatoTamano } from '../lib/format'
import { useToast } from './Toast'

const TIPOS = [
  { valor: 'avance', etiqueta: 'Avance' },
  { valor: 'hse', etiqueta: 'HSE' },
  { valor: 'calidad', etiqueta: 'Calidad' },
  { valor: 'incidente', etiqueta: 'Incidente' },
  { valor: 'comentario', etiqueta: 'Comentario' }
]

const AREAS = [
  'Movimiento de Tierras',
  'Obras Civiles',
  'Estructuras',
  'Piping',
  'Eléctrico / Instrumentación',
  'General'
]

const MAX_FOTOS = 5
const MAX_ADJUNTOS = 3
const MAX_BYTES_ADJUNTO = 10 * 1024 * 1024 // 10 MB
// Extensiones de adjunto permitidas (además de imágenes que van como fotos).
const EXT_ADJUNTO = ['pdf', 'xlsx', 'docx', 'dwg', 'zip']

function extension(nombre) {
  const i = nombre.lastIndexOf('.')
  return i >= 0 ? nombre.slice(i + 1).toLowerCase() : ''
}

export default function EntryFormModal({ usuario, onCerrar, onCreada }) {
  const toast = useToast()
  const [tipo, setTipo] = useState('avance')
  const [area, setArea] = useState(AREAS[0])
  const [descripcion, setDescripcion] = useState('')
  const [fotos, setFotos] = useState([]) // { file, url }
  const [adjuntos, setAdjuntos] = useState([]) // File
  const [guardando, setGuardando] = useState(false)
  const dialogRef = useRef(null)

  // Cerrar con Escape.
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape' && !guardando) onCerrar()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onCerrar, guardando])

  // Liberar object URLs de las vistas previas al desmontar.
  useEffect(() => {
    return () => fotos.forEach((f) => URL.revokeObjectURL(f.url))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function agregarFotos(e) {
    const seleccion = Array.from(e.target.files || [])
    e.target.value = '' // permite volver a elegir el mismo archivo
    const espacio = MAX_FOTOS - fotos.length
    if (espacio <= 0) {
      toast(`Máximo ${MAX_FOTOS} fotos.`, 'error')
      return
    }
    const nuevas = seleccion.slice(0, espacio).map((file) => ({
      file,
      url: URL.createObjectURL(file)
    }))
    if (seleccion.length > espacio) {
      toast(`Solo se agregaron ${espacio}; el máximo es ${MAX_FOTOS} fotos.`, 'info')
    }
    setFotos((prev) => [...prev, ...nuevas])
  }

  function quitarFoto(idx) {
    setFotos((prev) => {
      URL.revokeObjectURL(prev[idx].url)
      return prev.filter((_, i) => i !== idx)
    })
  }

  function agregarAdjuntos(e) {
    const seleccion = Array.from(e.target.files || [])
    e.target.value = ''
    const validos = []
    for (const file of seleccion) {
      if (!EXT_ADJUNTO.includes(extension(file.name))) {
        toast(`Tipo no permitido: ${file.name}`, 'error')
        continue
      }
      if (file.size > MAX_BYTES_ADJUNTO) {
        toast(`${file.name} supera 10 MB.`, 'error')
        continue
      }
      validos.push(file)
    }
    const espacio = MAX_ADJUNTOS - adjuntos.length
    if (espacio <= 0) {
      toast(`Máximo ${MAX_ADJUNTOS} adjuntos.`, 'error')
      return
    }
    setAdjuntos((prev) => [...prev, ...validos.slice(0, espacio)])
  }

  function quitarAdjunto(idx) {
    setAdjuntos((prev) => prev.filter((_, i) => i !== idx))
  }

  async function subirArchivo(file, entradaId, esFoto) {
    const ts = Date.now()
    const nombreLimpio = sanitizarNombre(file.name)
    const path = `${usuario.id}/${entradaId}/${ts}_${nombreLimpio}`
    const { error: errUp } = await supabase.storage
      .from(BUCKET)
      .upload(path, file, { contentType: file.type, upsert: false })
    if (errUp) throw errUp

    const { error: errMeta } = await supabase.from('archivos').insert({
      entrada_id: entradaId,
      autor_id: usuario.id,
      storage_path: path,
      nombre_original: file.name,
      mime_type: file.type || 'application/octet-stream',
      tamano_bytes: file.size,
      es_foto: esFoto
    })
    if (errMeta) throw errMeta
  }

  async function guardar(e) {
    e.preventDefault()
    if (!descripcion.trim()) {
      toast('La descripción es obligatoria.', 'error')
      return
    }
    setGuardando(true)
    try {
      // (1) Insert de la entrada.
      const { data: entrada, error: errEntrada } = await supabase
        .from('entradas')
        .insert({
          autor_id: usuario.id,
          tipo,
          area,
          descripcion: descripcion.trim()
        })
        .select('id')
        .single()
      if (errEntrada) throw errEntrada

      // (2 y 3) Subida de archivos + metadatos. Comprimimos fotos antes.
      const fallidos = []

      for (const f of fotos) {
        try {
          const comprimida = await comprimirImagen(f.file)
          await subirArchivo(comprimida, entrada.id, true)
        } catch (err) {
          console.error('Falló foto', f.file.name, err)
          fallidos.push(f.file.name)
        }
      }

      for (const file of adjuntos) {
        try {
          await subirArchivo(file, entrada.id, false)
        } catch (err) {
          console.error('Falló adjunto', file.name, err)
          fallidos.push(file.name)
        }
      }

      if (fallidos.length > 0) {
        toast(`Entrada creada, pero fallaron: ${fallidos.join(', ')}`, 'error')
      } else {
        toast('Entrada registrada.', 'exito')
      }
      onCreada()
    } catch (err) {
      console.error(err)
      toast('No se pudo guardar la entrada. Intenta de nuevo.', 'error')
    } finally {
      setGuardando(false)
    }
  }

  return (
    <div
      className="modal-fondo"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !guardando) onCerrar()
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
        ref={dialogRef}
      >
        <div className="modal-header">
          <h2 id="modal-titulo">Nueva entrada</h2>
          <button
            type="button"
            className="btn-cerrar"
            aria-label="Cerrar"
            onClick={onCerrar}
            disabled={guardando}
          >
            ×
          </button>
        </div>

        <form onSubmit={guardar} className="modal-form">
          <fieldset className="campo">
            <legend>Tipo</legend>
            <div className="chips">
              {TIPOS.map((t) => (
                <button
                  key={t.valor}
                  type="button"
                  className={`chip chip-${t.valor} ${tipo === t.valor ? 'chip-activo' : ''}`}
                  onClick={() => setTipo(t.valor)}
                  aria-pressed={tipo === t.valor}
                >
                  {t.etiqueta}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="campo">
            <span>Área</span>
            <select value={area} onChange={(e) => setArea(e.target.value)}>
              {AREAS.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </label>

          <label className="campo">
            <span>Descripción</span>
            <textarea
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              rows={4}
              maxLength={4000}
              placeholder="Describe lo ocurrido en terreno…"
              required
            />
          </label>

          <div className="campo">
            <span className="campo-label">Fotos (máx. {MAX_FOTOS})</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={agregarFotos}
              disabled={fotos.length >= MAX_FOTOS}
            />
            {fotos.length > 0 && (
              <div className="miniaturas">
                {fotos.map((f, i) => (
                  <div key={i} className="miniatura">
                    <img src={f.url} alt={`Vista previa ${i + 1}`} />
                    <button
                      type="button"
                      className="miniatura-quitar"
                      aria-label="Quitar foto"
                      onClick={() => quitarFoto(i)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="campo">
            <span className="campo-label">
              Adjuntos (máx. {MAX_ADJUNTOS}, 10 MB c/u — pdf, xlsx, docx, dwg, zip)
            </span>
            <input
              type="file"
              accept=".pdf,.xlsx,.docx,.dwg,.zip"
              multiple
              onChange={agregarAdjuntos}
              disabled={adjuntos.length >= MAX_ADJUNTOS}
            />
            {adjuntos.length > 0 && (
              <ul className="lista-adjuntos">
                {adjuntos.map((file, i) => (
                  <li key={i}>
                    <span className="adjunto-nombre">{file.name}</span>
                    <span className="adjunto-tamano">{formatoTamano(file.size)}</span>
                    <button
                      type="button"
                      className="btn-enlace btn-quitar"
                      onClick={() => quitarAdjunto(i)}
                    >
                      Quitar
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="modal-acciones">
            <button
              type="button"
              className="btn-secundario"
              onClick={onCerrar}
              disabled={guardando}
            >
              Cancelar
            </button>
            <button type="submit" className="btn-primario" disabled={guardando}>
              {guardando ? 'Guardando…' : 'Guardar entrada'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
