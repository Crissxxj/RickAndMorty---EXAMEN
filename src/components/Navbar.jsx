import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__brand">
        <span className="navbar__portal" />
        <span>Rick &amp; Morty Explorer</span>
      </div>
      <nav className="navbar__links">
        <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
          Inicio
        </NavLink>
        <NavLink to="/explorar" className={({ isActive }) => (isActive ? "active" : "")}>
          Explorar
        </NavLink>
        <NavLink to="/acerca-de" className={({ isActive }) => (isActive ? "active" : "")}>
          Acerca de
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
