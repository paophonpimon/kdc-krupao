import { FormEvent, useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { navigationItems } from '../../data/navigation'

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.search, location.hash])

  useEffect(() => {
    if (!menuOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = searchTerm.trim()
    navigate(value ? `/lessons?q=${encodeURIComponent(value)}` : '/lessons')
  }

  return (
    <header className={`site-header${isHome ? ' home-header' : ' inner-header'}`}>
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="KDC KRUPAO หน้าแรก">
          <span className="brand-mark" aria-hidden="true">
            <span>K</span>
          </span>
          <span className="brand-copy">
            <strong>KDC KRUPAO</strong>
            <small>Digital Classroom</small>
          </span>
        </Link>

        <button
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={`main-nav${menuOpen ? ' is-open' : ''}`}
          id="main-navigation"
          aria-label="เมนูหลัก"
        >
          {navigationItems.map((item) => (
            <NavLink
              end={item.to === '/'}
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <form className="search-box" role="search" onSubmit={handleSearch}>
            <label className="sr-only" htmlFor="site-search">
              ค้นหาบทเรียน
            </label>
            <input
              id="site-search"
              type="search"
              placeholder="ค้นหา..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
            <button type="submit" aria-label="ค้นหาบทเรียน">
              <span className="search-symbol" aria-hidden="true" />
            </button>
          </form>
          <Link className="login-button" to="/login">
            <span className="user-symbol" aria-hidden="true" />
            <span>เข้าสู่ระบบ</span>
          </Link>
        </div>
      </div>
    </header>
  )
}

export default SiteHeader
