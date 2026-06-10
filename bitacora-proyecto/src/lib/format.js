// Helpers de fecha/hora en español de Chile (es-CL).

const LOCALE = 'es-CL'

// "miércoles 10 de junio de 2026"
export function formatoDiaLargo(fecha) {
  const d = new Date(fecha)
  return d.toLocaleDateString(LOCALE, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

// "14:32"
export function formatoHora(fecha) {
  const d = new Date(fecha)
  return d.toLocaleTimeString(LOCALE, { hour: '2-digit', minute: '2-digit' })
}

// "10-06-2026 14:32" (para el log de auditoría)
export function formatoLog(fecha) {
  const d = new Date(fecha)
  const dd = String(d.getDate()).padStart(2, '0')
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const yyyy = d.getFullYear()
  const hh = String(d.getHours()).padStart(2, '0')
  const mi = String(d.getMinutes()).padStart(2, '0')
  return `${dd}-${mm}-${yyyy} ${hh}:${mi}`
}

// Clave de día (YYYY-MM-DD en hora local) para agrupar entradas.
export function claveDia(fecha) {
  const d = new Date(fecha)
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

// Tamaño legible: 1.2 MB, 340 KB, etc.
export function formatoTamano(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
