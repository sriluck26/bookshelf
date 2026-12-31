import { useEffect } from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import { useLibrary } from "./store/library";
import Layout from "./components/Layout";
import HomePage from "./pages/Home";
import CataloguePage from "./pages/Catalogue";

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
        </Route>
      </Routes>
    </HashRouter>
  );
}

