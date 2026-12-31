import { NavLink, Outlet } from "react-router-dom";
import "./Layout.css";

export default function Layout() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header className="site-header">
        <nav>
          <img
            className="site-logo"
            src={`${import.meta.env.BASE_URL}Logo.jpg`}
            alt="BookShelf"
          />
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

      <button
        className="back-to-top"
        type="button"
        aria-label="Back to top"
        title="Back to top"
        onClick={scrollToTop}
      >
        ↑ Top
      </button>
    </>
  );
}
