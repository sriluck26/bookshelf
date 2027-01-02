import { useEffect } from "react";
import { HashRouter, Routes, Route, Navigate, Outlet, Link, useLocation } from "react-router-dom";
import { useLibrary, type Role } from "./store/library";
import Layout from "./components/Layout";
import HomePage from "./pages/Home";
import CataloguePage from "./pages/Catalogue";
import BookDetailsPage from "./pages/BookInfo";
import AddBookPage from "./pages/AddBook";
import LoginPage from "./pages/UserLogin";
import MyLoans from "./pages/Loans";

export function Guard({ role }: { role: Role }) {
  const user = useLibrary((s) => s.user);
  const { pathname } = useLocation();

  if (!user?.token) {
    return <Navigate replace to="/login" state={{ from: pathname }} />;
  }

  if (user.role !== role) {
    return (
      <section>
        <h1>Access restricted</h1>
        <Link to="/catalogue">Back to catalogue</Link>
      </section>
    );
  }

  return <Outlet />;
}

export default function App() {
  const load = useLibrary((state) => state.load);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalogue" element={<CataloguePage />} />
          <Route path="/books/:id" element={<BookDetailsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route element={<Guard role="member" />}>
            <Route path="/loans" element={<MyLoans />} />
          </Route>
          <Route element={<Guard role="admin" />}>
            <Route path="/add" element={<AddBookPage />} />
            <Route
              path="/books/:id/edit"
              element={<AddBookPage mode="edit" />}
            />
          </Route>
        </Route>
      </Routes>
    </HashRouter>
  );
}

