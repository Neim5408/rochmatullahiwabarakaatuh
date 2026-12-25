import { useEffect, useState } from 'react'
import { BioPage } from './pages/Bio'
import { EventPage } from './pages/Event'
import { BooksPage } from './pages/Books'
import { currentRoute } from './paths'
import './App.css'

function App() {
  const [path, setPath] = useState(currentRoute)

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash.startsWith('#/')) {
        setPath(currentRoute())
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [path])

  if (path === '/event') return <EventPage />
  if (path === '/ebook' || path === '/buku') return <BooksPage />
  return <BioPage />
}

export default App
