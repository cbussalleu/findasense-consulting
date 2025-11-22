import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    let isMounted = true; // Flag para verificar si el hook está montado

    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      if (!isMounted) return; // Evitar actualizaciones de estado si está desmontado
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener("change", onChange)
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    return () => {
      isMounted = false; // Marcar como desmontado
      mql.removeEventListener("change", onChange)
    }
  }, [])

  return !!isMobile
}
