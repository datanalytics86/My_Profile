import { createContext, useContext, useState, useCallback, useRef } from 'react'

const ToastContext = createContext(() => {})

// Hook para disparar toasts: const toast = useToast(); toast('Listo', 'exito')
export function useToast() {
  return useContext(ToastContext)
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const idRef = useRef(0)

  const mostrar = useCallback((mensaje, tipo = 'info') => {
    const id = ++idRef.current
    setToasts((prev) => [...prev, { id, mensaje, tipo }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 4000)
  }, [])

  return (
    <ToastContext.Provider value={mostrar}>
      {children}
      <div className="toast-contenedor" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast-${t.tipo}`}>
            {t.mensaje}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
