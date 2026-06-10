// Compresión de imágenes en el navegador con canvas, antes de subir.
// Lado mayor máx. 1280 px, JPEG calidad 0.72.

const MAX_LADO = 1280
const CALIDAD = 0.72

export async function comprimirImagen(file) {
  // Si no es imagen, devolvemos el archivo tal cual.
  if (!file.type.startsWith('image/')) return file

  try {
    const bitmap = await cargarBitmap(file)
    const { width, height } = escalar(bitmap.width, bitmap.height)

    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    ctx.drawImage(bitmap, 0, 0, width, height)
    if (bitmap.close) bitmap.close()

    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, 'image/jpeg', CALIDAD)
    )

    // Si por alguna razón no se generó blob, usamos el original.
    if (!blob) return file

    const nombre = file.name.replace(/\.[^.]+$/, '') + '.jpg'
    return new File([blob], nombre, { type: 'image/jpeg' })
  } catch (e) {
    // Ante cualquier fallo de compresión, subimos el original.
    console.warn('No se pudo comprimir la imagen, se usa el original:', e)
    return file
  }
}

function escalar(w, h) {
  const lado = Math.max(w, h)
  if (lado <= MAX_LADO) return { width: w, height: h }
  const factor = MAX_LADO / lado
  return { width: Math.round(w * factor), height: Math.round(h * factor) }
}

async function cargarBitmap(file) {
  if (window.createImageBitmap) {
    return await createImageBitmap(file)
  }
  // Fallback para navegadores sin createImageBitmap.
  return await new Promise((resolve, reject) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(img)
    }
    img.onerror = (e) => {
      URL.revokeObjectURL(url)
      reject(e)
    }
    img.src = url
  })
}

// Sanitiza un nombre de archivo para usarlo en un path de Storage.
// Solo deja [a-zA-Z0-9._-].
export function sanitizarNombre(nombre) {
  const limpio = nombre
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // quita acentos
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/_+/g, '_')
  return limpio || 'archivo'
}
