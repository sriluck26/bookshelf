import { NavLink, Outlet, useNavigate } from "react-router-dom";
import "./Layout.css";
import { useLibrary } from "../store/library";

export default function Layout() {
  const { user, logout } = useLibrary();
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <header className="site-header">
        <nav aria-label="Main">
          <img
            className="site-logo"
            src={`${import.meta.env.BASE_URL}Logo.jpg`}
            alt="BookShelf"
          />
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/catalogue">Catalogue</NavLink>

          {user?.role === "admin" && (
            <NavLink to="/add">Add book</NavLink>
          )}

          {user?.role === "member" && (
            <NavLink to="/loans">My Loans</NavLink>)}

          {user ? (
            <button type="button" onClick={handleLogout}>
              Log out ({user.username})
            </button>
          ) : (
            <NavLink to="/login">Log in</NavLink>
          )}

        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <small>BookShelf Library Catalogue</small>
        <br />
        <small>CW demo: Changes are lost when you refresh.</small>
      </footer>

      <button
        className="back-to-top"
        type="button"
        aria-label="Back to top"
        onClick={scrollToTop}
      >
        Back to top
      </button>
    </>
  );
}