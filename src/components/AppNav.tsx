import { NavLink } from 'react-router-dom';

export function AppNav() {
  return (
    <nav className="app-nav">
      <NavLink to="/builder" className={({ isActive }) => `app-nav-link ${isActive ? 'active' : ''}`}>
        Builder
      </NavLink>
      <NavLink to="/preview" className={({ isActive }) => `app-nav-link ${isActive ? 'active' : ''}`}>
        Preview
      </NavLink>
      <NavLink to="/proof" className={({ isActive }) => `app-nav-link ${isActive ? 'active' : ''}`}>
        Proof
      </NavLink>
    </nav>
  );
}
