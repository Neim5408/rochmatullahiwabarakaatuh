import { BioPage } from './pages/Bio'
import { EventPage } from './pages/Event'
import { BooksPage } from './pages/Books'
import './App.css'

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  if (path === '/event') return <EventPage />
  if (path === '/ebook' || path === '/buku') return <BooksPage />
  return <BioPage />
}

export default App
