import HomePage from "./pages/HomePage";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import MovieDetailPage from "./pages/MovieDetailPage";
import FavoritesPage from "./pages/FavoritesPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/peliculas/:movieId" element={<MovieDetailPage />} />
        <Route path="/favoritas" element={<FavoritesPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
