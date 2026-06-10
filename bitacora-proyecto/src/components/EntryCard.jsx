import { useState, useEffect } from 'react'
import { supabase, BUCKET } from '../supabaseClient'
import { formatoHora, formatoTamano } from '../lib/format'
import { useToast } from './Toast'

const TIPO_ETIQUETA = {
  avance: 'Avance',
  hse: 'HSE',
  calidad: 'Calidad',
  incidente: 'Incidente',
  comentario: 'Comentario'
}

// Crea una signed URL temporal (1 hora) para un objeto privado de Storage.
async function urlFirmada(path) {
  const { data, error } = await supabase.storage
    .from(BUCKET)
    .createSignedUrl(path, 3600)
  if (error) throw error
  return data.signedUrl
}

export default function EntryCard({ entrada, usuario, onComentarioCreado }) {
  const toast = useToast()
  const [texto, setTexto] = useState('')
  const [enviando, setEnviando] = useState(false)

  const fotos = (entrada.archivos || []).filter((a) => a.es_foto)
  const adjuntos = (entrada.archivos || []).filter((a) => !a.es_foto)
  const comentarios = entrada.comentarios || []
  const autor = entrada.profiles?.nombre || 'Desconocido'

  async function abrirArchivo(path) {
    try {
      const url = await urlFirmada(path)
      window.open(url, '_blank', 'noopener')
    } catch (e) {
      console.error(e)
      toast('No se pudo abrir el archivo.', 'error')
    }
  }

  async function enviarComentario(e) {
    e.preventDefault()
    const t = texto.trim()
    if (!t) return
    setEnviando(true)
    try {
      const { error } = await supabase.from('comentarios').insert({
        entrada_id: entrada.id,
        autor_id: usuario.id,
        texto: t
      })
      if (error) throw error
      setTexto('')
      onComentarioCreado()
    } catch (err) {
      console.error(err)
      toast('No se pudo enviar el comentario.', 'error')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <article className="entrada">
      <div className="entrada-cabecera">
        <span className={`badge badge-${entrada.tipo}`}>
          {TIPO_ETIQUETA[entrada.tipo] || entrada.tipo}
        </span>
        <span className="entrada-meta">
          {autor} · {entrada.area} · {formatoHora(entrada.created_at)}
        </span>
      </div>

      <p className="entrada-descripcion">{entrada.descripcion}</p>

      {fotos.length > 0 && (
        <div className="grilla-fotos">
          {fotos.map((f) => (
            <button
              key={f.id}
              type="button"
              className="foto-mini"
              onClick={() => abrirArchivo(f.storage_path)}
              aria-label={`Abrir foto ${f.nombre_original}`}
            >
              <FotoMini path={f.storage_path} alt={f.nombre_original} />
            </button>
          ))}
        </div>
      )}

      {adjuntos.length > 0 && (
        <ul className="lista-adjuntos lista-adjuntos-card">
          {adjuntos.map((a) => (
            <li key={a.id}>
              <button
                type="button"
                className="btn-enlace"
                onClick={() => abrirArchivo(a.storage_path)}
              >
                📎 {a.nombre_original}
              </button>
              <span className="adjunto-tamano">{formatoTamano(a.tamano_bytes)}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="comentarios">
        {comentarios.map((c) => (
          <div key={c.id} className="comentario">
            <span className="comentario-autor">{c.profiles?.nombre || 'Desconocido'}</span>
            <span className="comentario-hora">{formatoHora(c.created_at)}</span>
            <p className="comentario-texto">{c.texto}</p>
          </div>
        ))}

        <form onSubmit={enviarComentario} className="comentario-form">
          <input
            type="text"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Agregar comentario…"
            maxLength={2000}
            aria-label="Agregar comentario"
          />
          <button type="submit" className="btn-secundario" disabled={enviando || !texto.trim()}>
            {enviando ? '…' : 'Enviar'}
          </button>
        </form>
      </div>
    </article>
  )
}

// Miniatura que carga su signed URL de forma perezosa.
function FotoMini({ path, alt }) {
  const [url, setUrl] = useState(null)
  useEffect(() => {
    let activo = true
    urlFirmada(path)
      .then((u) => { if (activo) setUrl(u) })
      .catch(() => {})
    return () => { activo = false }
  }, [path])

  if (!url) return <span className="foto-cargando" aria-hidden="true" />
  return <img src={url} alt={alt} loading="lazy" />
}
