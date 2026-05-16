import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { deleteFavoriteMovie, getFavoriteMovies } from "../api/movieApi";

function FavoritesPage() {
  const navigate = useNavigate();

  const [favorites, setFavorites] = useState([]);
  const [yearFilter, setYearFilter] = useState("");
  const [minRatingFilter, setMinRatingFilter] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    loadFavorites();
  }, []);

  async function loadFavorites(customFilters = null) {
    const filters = customFilters || {
      anio: yearFilter,
      min_rating: minRatingFilter,
      ordenar_por: sortBy,
    };

    try {
      setIsLoading(true);
      setErrorMessage("");
      setSuccessMessage("");

      const data = await getFavoriteMovies(filters);

      setFavorites(data);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  // función para manejar los filtros
  function handleApplyFilters(event) {
    event.preventDefault();

    loadFavorites();
  }

  function handleClearFilters() {
    setYearFilter("");
    setMinRatingFilter("");
    setSortBy("");

    loadFavorites({
      anio: "",
      min_rating: "",
      ordenar_por: "",
    });
  }

  async function handleDeleteFavorite(favoriteId) {
    try {
      setErrorMessage("");
      setSuccessMessage("");

      await deleteFavoriteMovie(favoriteId);

      setSuccessMessage("Película eliminada de favoritas");
      await loadFavorites();
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  function handleViewDetail(movie) {
    navigate(`/peliculas/${movie.external_movie_id}`);
  }

  return (
    <main className="page">
      <header className="favorites-header">
        <div>
          <h1>Películas favoritas</h1>
          <p>Consulta, filtra, ordena y elimina tus películas guardadas.</p>
        </div>

        <button
          type="button"
          className="back-button"
          onClick={() => navigate("/")}
        >
          ← Volver al inicio
        </button>
      </header>

      <form className="favorites-filters" onSubmit={handleApplyFilters}>
        <div className="filter-field">
          <label htmlFor="yearFilter">Año</label>
          <input
            id="yearFilter"
            type="number"
            placeholder="Ej: 1999"
            value={yearFilter}
            onChange={(event) => setYearFilter(event.target.value)}
          />
        </div>

        <div className="filter-field">
          <label htmlFor="minRatingFilter">Calificación mínima</label>
          <input
            id="minRatingFilter"
            type="number"
            min="0"
            max="10"
            step="0.1"
            placeholder="Ej: 8"
            value={minRatingFilter}
            onChange={(event) => setMinRatingFilter(event.target.value)}
          />
        </div>

        <div className="filter-field">
          <label htmlFor="sortBy">Ordenar por</label>
          <select
            id="sortBy"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="">Sin orden</option>
            <option value="titulo">Título A-Z</option>
            <option value="anio">Año descendente</option>
            <option value="calificacion">Calificación descendente</option>
          </select>
        </div>

        <div className="filter-actions">
          <button type="submit">Aplicar</button>
          <button type="button" onClick={handleClearFilters}>
            Limpiar
          </button>
        </div>
      </form>

      {isLoading && <p className="status-message">Cargando favoritas...</p>}

      {errorMessage && <p className="error-message">{errorMessage}</p>}

      {successMessage && <p className="success-message">{successMessage}</p>}

      {!isLoading && !errorMessage && favorites.length === 0 && (
        <p className="status-message">
          No tienes películas favoritas guardadas.
        </p>
      )}

      <section className="movie-grid">
        {favorites.map((movie) => (
          <article className="movie-card" key={movie.id}>
            <div className="movie-poster-wrapper">
              {movie.poster_url ? (
                <img
                  className="movie-poster"
                  src={movie.poster_url}
                  alt={`Poster de ${movie.title}`}
                />
              ) : (
                <div className="movie-poster-placeholder">Sin poster</div>
              )}
            </div>

            <div className="movie-card-content">
              <h3>{movie.title}</h3>

              <p className="movie-meta">
                {movie.release_year || "Sin año"} · ⭐{" "}
                {typeof movie.rating === "number"
                  ? movie.rating.toFixed(1)
                  : "N/A"}
              </p>

              <p className="movie-overview">
                {movie.overview || "Sin descripción disponible."}
              </p>

              <div className="movie-card-actions">
                <button type="button" onClick={() => handleViewDetail(movie)}>
                  Ver detalle
                </button>

                <button
                  type="button"
                  className="remove-favorite-button"
                  onClick={() => handleDeleteFavorite(movie.id)}
                >
                  Eliminar de favoritas
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default FavoritesPage;
