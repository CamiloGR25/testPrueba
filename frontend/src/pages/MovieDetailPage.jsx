import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { addFavoriteMovie, getMovieDetail } from "../api/movieApi";

function MovieDetailPage() {
  const { movieId } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [favoriteMessage, setFavoriteMessage] = useState("");

  useEffect(() => {
    loadMovieDetail();
  }, [movieId]);

  async function loadMovieDetail() {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const data = await getMovieDetail(movieId);

      setMovie(data);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  // función para manejar la adición a favoritas desde el detalle
  async function handleAddFavorite() {
    try {
      setFavoriteMessage("");

      await addFavoriteMovie(movie);

      setFavoriteMessage("Película agregada a favoritas");
    } catch (error) {
      setFavoriteMessage(error.message);
    }
  }

  if (isLoading) {
    return (
      <main className="page">
        <p className="status-message">Cargando detalle...</p>
      </main>
    );
  }

  if (errorMessage) {
    return (
      <main className="page">
        <p className="error-message">{errorMessage}</p>
        <button type="button" onClick={() => navigate("/")}>
          Volver
        </button>
      </main>
    );
  }

  if (!movie) {
    return null;
  }

  return (
    <main className="page">
      <button
        type="button"
        className="back-button"
        onClick={() => navigate(-1)}
      >
        ← Volver
      </button>

      <section className="movie-detail">
        <div className="movie-detail-poster">
          {movie.poster_url ? (
            <img src={movie.poster_url} alt={`Poster de ${movie.title}`} />
          ) : (
            <div className="movie-poster-placeholder">Sin poster</div>
          )}
        </div>

        <div className="movie-detail-content">
          <h1>{movie.title}</h1>

          <p className="movie-meta">
            {movie.release_year || "Sin año"} · ⭐{" "}
            {movie.rating ? movie.rating.toFixed(1) : "N/A"} ·{" "}
            {movie.runtime ? `${movie.runtime} min` : "Duración no disponible"}
          </p>

          <p>
            <strong>Título original:</strong>{" "}
            {movie.original_title || "No disponible"}
          </p>

          <p>
            <strong>Idioma original:</strong>{" "}
            {movie.original_language || "No disponible"}
          </p>

          <p>
            <strong>Fecha de estreno:</strong>{" "}
            {movie.release_date || "No disponible"}
          </p>

          <div>
            <strong>Géneros:</strong>
            <div className="tag-list">
              {movie.genres.length > 0 ? (
                movie.genres.map((genre) => <span key={genre}>{genre}</span>)
              ) : (
                <span>No disponibles</span>
              )}
            </div>
          </div>

          <div>
            <strong>Reparto principal:</strong>
            <div className="tag-list">
              {movie.main_cast.length > 0 ? (
                movie.main_cast.map((actor) => <span key={actor}>{actor}</span>)
              ) : (
                <span>No disponible</span>
              )}
            </div>
          </div>

          <section>
            <h2>Sinopsis</h2>
            <p className="detail-overview">
              {movie.overview || "Sin descripción disponible."}
            </p>
          </section>

          {favoriteMessage && <p className="card-message">{favoriteMessage}</p>}

          <button
            type="button"
            className="favorite-detail-button"
            onClick={handleAddFavorite}
          >
            Agregar a favoritas
          </button>
        </div>
      </section>
    </main>
  );
}

export default MovieDetailPage;
