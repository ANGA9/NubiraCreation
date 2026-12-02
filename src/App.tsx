import { useState, useEffect } from 'react'
import NubiraGroupLanding from './NubiraGroupLanding'
import NubiraCreationApparel from './NubiraCreationApparel'
import ContactPage from './ContactPage'

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.toLowerCase()
      const hash = window.location.hash.toLowerCase()
      if (path.includes('nubira-creation') || hash.includes('nubira-creation')) {
        return '/nubira-creation'
      }
      if (path.includes('contact')) {
        return '/contact'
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
      } else if (path.includes('contact')) {
        setCurrentPath('/contact')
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

  if (currentPath === '/contact') {
    return <ContactPage onNavigate={navigateTo} />
  }

  return (
    <NubiraGroupLanding onNavigateToContact={() => navigateTo('/contact')} />
  )
}
