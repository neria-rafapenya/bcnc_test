import { Link } from 'react-router-dom'
import { useLoading } from '../hooks/useLoading'
import './Header.css'

export function Header() {
  const { isLoading } = useLoading()

  return (
    <header className="header">
      <Link to="/" className="header__title">
        Podcaster
      </Link>
      {isLoading && <span className="header__spinner" role="status" aria-label="Cargando" />}
    </header>
  )
}
