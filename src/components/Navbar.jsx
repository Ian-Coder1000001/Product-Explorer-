import { NavLink } from 'react-router-dom';

export function Navbar({ theme, onToggleTheme, favouritesCount }) {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" className="navbar__brand">
          Product Explorer
        </NavLink>
        <nav className="navbar__links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Products
          </NavLink>
          <NavLink to="/favourites" className={({ isActive }) => (isActive ? 'active' : '')}>
            Favourites{favouritesCount > 0 ? ` (${favouritesCount})` : ''}
          </NavLink>
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>
        </nav>
      </div>
    </header>
  );
}
