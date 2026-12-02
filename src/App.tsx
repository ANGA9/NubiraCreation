import { useState, useEffect } from 'react'
import NubiraGroupLanding from './NubiraGroupLanding'
import NubiraCreationApparel from './NubiraCreationApparel'

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.toLowerCase()
      const hash = window.location.hash.toLowerCase()
      if (path.includes('nubira-creation') || hash.includes('nubira-creation')) {
        return '/nubira-creation'
      }
    }
    return '/'
  })

  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname.toLowerCase()
      const hash = window.location.hash.toLowerCase()
      if (path.includes('nubira-creation') || hash.includes('nubira-creation')) {
        setCurrentPath('/nubira-creation')
      } else {
        setCurrentPath('/')
      }
      window.scrollTo(0, 0)
    }

    window.addEventListener('popstate', handleLocationChange)
    window.addEventListener('hashchange', handleLocationChange)
    return () => {
      window.removeEventListener('popstate', handleLocationChange)
      window.removeEventListener('hashchange', handleLocationChange)
    }
  }, [])

  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path)
    setCurrentPath(path)
    window.scrollTo(0, 0)
  }

  if (currentPath === '/nubira-creation') {
    return <NubiraCreationApparel />
  }

  return (
    <NubiraGroupLanding onNavigateToCreation={() => navigateTo('/nubira-creation')} />
  )
}
