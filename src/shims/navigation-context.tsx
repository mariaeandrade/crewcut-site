import React, { createContext, useContext, useState, useEffect } from 'react'

type NavigationContextType = {
  pathname: string
  navigate: (href: string) => void
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined)

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = useState(() => {
    // Inicializa com o hash/caminho atual se aplicável, senão '/'
    const hash = window.location.hash
    if (hash.startsWith('#')) {
      return hash.substring(1) || '/'
    }
    return '/'
  })

  const navigate = (href: string) => {
    window.location.hash = href
    setPathname(href)
  }

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash
      if (hash.startsWith('#')) {
        setPathname(hash.substring(1) || '/')
      } else {
        setPathname('/')
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return (
    <NavigationContext.Provider value={{ pathname, navigate }}>
      {children}
    </NavigationContext.Provider>
  )
}

export function useNavigation() {
  const context = useContext(NavigationContext)
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider')
  }
  return context
}
