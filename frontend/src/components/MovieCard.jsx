function MovieCard({ movie }) {
  return (
    <article className="movie-card">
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
          {movie.rating ? movie.rating.toFixed(1) : "N/A"}
        </p>

        <p className="movie-overview">
          {movie.overview || "Sin descripción disponible."}
        </p>

        <div className="movie-card-actions">
          <button type="button">Ver detalle</button>
          <button type="button">Agregar a favoritas</button>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
