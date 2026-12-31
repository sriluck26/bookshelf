import { NavLink, Outlet } from "react-router-dom";
import "./Layout.css";

export default function Layout() {
  return (
    <>
      <header>
        <nav>
          <span>BookShelf</span>
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/catalogue">Catalogue</NavLink>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <small>BookShelf Library Catalogue</small>
      </footer>
    </>
  );
}
