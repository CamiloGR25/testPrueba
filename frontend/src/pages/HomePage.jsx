import { useEffect, useState } from "react";
import { getPopularMovies, searchMovies } from "../api/movieApi";
import MovieCard from "../components/MovieCard";

function HomePage() {
  const [movies, setMovies] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [pageTitle, setPageTitle] = useState("Películas populares");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    loadPopularMovies();
  }, []);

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

  // función para manejar la búsqueda de películas
  async function handleSearch(event) {
    event.preventDefault();

    const query = searchText.trim();

    if (!query) {
      loadPopularMovies();
      return;
    }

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

  return (
    <main className="page">
      <header className="main-header">
        <div className="header-content">
          <h1>Movie Search</h1>
          <p>Explora peliculas, consulta detalles y guarda tus favoritas.</p>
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

        <button type="button" onClick={loadPopularMovies}>
          Limpiar
        </button>

        <button type="button" className="favorites-link">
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
          <MovieCard key={movie.external_movie_id} movie={movie} />
        ))}
      </section>
    </main>
  );
}

export default HomePage;
