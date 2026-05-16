import { useState } from "react";

function MovieCard({
  movie,
  favorite = null,
  onViewDetail,
  onAddFavorite,
  onRemoveFavorite,
}) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [message, setMessage] = useState("");

  const isFavorite = favorite !== null && favorite !== undefined;

  // función para manejar el clic en el botón de agregar/eliminar de favoritas
  async function handleFavoriteClick() {
    try {
      setIsProcessing(true);
      setMessage("");

      if (isFavorite) {
        await onRemoveFavorite(favorite.id);
        setMessage("Eliminada de favoritas");
      } else {
        await onAddFavorite(movie);
        setMessage("Agregada a favoritas");
      }
    } catch (error) {
      setMessage(error.message || "Ocurrió un error");
    } finally {
      setIsProcessing(false);
    }
  }

  return (
    <article className="movie-card">
      <div className="movie-poster-wrapper">
        {movie?.poster_url ? (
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
        <h3>{movie?.title || "Sin título"}</h3>

        <p className="movie-meta">
          {movie?.release_year || "Sin año"} · ⭐{" "}
          {typeof movie?.rating === "number" ? movie.rating.toFixed(1) : "N/A"}
        </p>

        <p className="movie-overview">
          {movie?.overview || "Sin descripción disponible."}
        </p>

        {message && <p className="card-message">{message}</p>}

        <div className="movie-card-actions">
          <button type="button" onClick={() => onViewDetail(movie)}>
            Ver detalle
          </button>

          <button
            type="button"
            className={
              isFavorite ? "remove-favorite-button" : "add-favorite-button"
            }
            onClick={handleFavoriteClick}
            disabled={isProcessing}
          >
            {isProcessing
              ? "Procesando..."
              : isFavorite
                ? "Eliminar de favoritas"
                : "Agregar a favoritas"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
