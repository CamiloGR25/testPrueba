import { useEffect, useState } from "react";
import {
  addFavoriteMovie,
  getPopularMovies,
  searchMovies,
  getFavoriteMovies,
  deleteFavoriteMovie,
} from "../api/movieApi";
import { useNavigate, useSearchParams } from "react-router-dom";
import MovieCard from "../components/MovieCard";

function HomePage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const queryFromUrl = searchParams.get("q") || "";

  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [searchText, setSearchText] = useState(queryFromUrl);
  const [pageTitle, setPageTitle] = useState("Películas populares");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    loadFavorites();
  }, []);

  useEffect(() => {
    setSearchText(queryFromUrl);

    if (queryFromUrl) {
      loadSearchResults(queryFromUrl);
    } else {
      loadPopularMovies();
    }
  }, [queryFromUrl]);

  async function loadFavorites() {
    try {
      const data = await getFavoriteMovies();
      setFavorites(data);
    } catch (error) {
      console.error(error);
    }
  }

  async function loadPopularMovies() {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const data = await getPopularMovies();

      setMovies(data);
      setPageTitle("Películas populares");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  // función para cargar los resultados de búsqueda
  async function loadSearchResults(query) {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const data = await searchMovies(query);

      setMovies(data);
      setPageTitle(`Resultados para "${query}"`);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  // función para manejar el envío del formulario de búsqueda
  function handleSearch(event) {
    event.preventDefault();

    const query = searchText.trim();

    if (!query) {
      setSearchParams({});
      return;
    }

    setSearchParams({ q: query });
  }

  // función para limpiar la búsqueda y mostrar las películas populares
  function handleClearSearch() {
    setSearchText("");
    setSearchParams({});
  }

  function handleViewDetail(movie) {
    navigate(`/peliculas/${movie.external_movie_id}`);
  }

  async function handleAddFavorite(movie) {
    await addFavoriteMovie(movie);
    await loadFavorites();
  }

  async function handleRemoveFavorite(favoriteId) {
    await deleteFavoriteMovie(favoriteId);
    await loadFavorites();
  }

  // función para ir a la página de favoritas
  function handleGoToFavorites() {
    navigate("/favoritas");
  }

  function getFavoriteByMovieId(externalMovieId) {
    return favorites.find(
      (favorite) => favorite.external_movie_id === externalMovieId,
    );
  }

  return (
    <main className="page">
      <header className="main-header">
        <div className="header-content">
          <h1>Movie Search</h1>
          <p>Explora películas, consulta detalles y guarda tus favoritas.</p>
        </div>
      </header>

      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Buscar película..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <button type="submit">Buscar</button>

        <button type="button" onClick={handleClearSearch}>
          Limpiar
        </button>

        <button
          type="button"
          className="favorites-link"
          onClick={handleGoToFavorites}
        >
          Ver favoritas
        </button>
      </form>

      <section className="section-header">
        <h2>{pageTitle}</h2>
      </section>

      {isLoading && <p className="status-message">Cargando películas...</p>}

      {errorMessage && <p className="error-message">{errorMessage}</p>}

      {!isLoading && !errorMessage && movies.length === 0 && (
        <p className="status-message">No se encontraron películas.</p>
      )}

      <section className="movie-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.external_movie_id}
            movie={movie}
            favorite={getFavoriteByMovieId(movie.external_movie_id)}
            onViewDetail={handleViewDetail}
            onAddFavorite={handleAddFavorite}
            onRemoveFavorite={handleRemoveFavorite}
          />
        ))}
      </section>
    </main>
  );
}

export default HomePage;
