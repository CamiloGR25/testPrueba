const API_URL = import.meta.env.VITE_API_URL;

// funcion para obtener las peliculas populares
export async function getPopularMovies() {
    const response = await fetch(`${API_URL}/api/peliculas/populares`);

    if (!response.ok) {
        throw new Error("No se pudieron cargar las películas populares");
    }

    return response.json();
}

// función para buscar películas por título
export async function searchMovies(query) {
    const response = await fetch(`${API_URL}/api/peliculas/buscar?q=${encodeURIComponent(query)}`);

    if (!response.ok) {
        throw new Error("No se pudo realizar la búsqueda");
    }

    return response.json();
}

// función para obtener el detalle de una película por su ID
export async function getMovieDetail(movieId) {
    const response = await fetch(`${API_URL}/api/peliculas/${movieId}`);

    if (!response.ok) {
        throw new Error("No se pudo cargar el detalle de la película");
    }

    return response.json();
}

// función para agregar una pelicula a favoritas
export async function addFavoriteMovie(movie) {
    const response = await fetch(`${API_URL}/api/favoritas/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(movie),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "No se pudo agregar a favoritas");
    }

    return response.json();
}

// función para obtener las películas favoritas
export async function getFavoriteMovies(filters = {}) {
    const params = new URLSearchParams();

    if (filters.anio !== undefined && filters.anio !== null && filters.anio !== "") {
        params.append("anio", filters.anio);
    }

    if (
        filters.min_rating !== undefined &&
        filters.min_rating !== null &&
        filters.min_rating !== ""
    ) {
        params.append("min_rating", filters.min_rating);
    }

    if (
        filters.ordenar_por !== undefined &&
        filters.ordenar_por !== null &&
        filters.ordenar_por !== ""
    ) {
        params.append("ordenar_por", filters.ordenar_por);
    }

    const queryString = params.toString();

    const url = queryString
        ? `${API_URL}/api/favoritas/?${queryString}`
        : `${API_URL}/api/favoritas/`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("No se pudieron cargar las películas favoritas");
    }

    return response.json();
}

// función para eliminar una película de favoritas
export async function deleteFavoriteMovie(favoriteId) {
    const response = await fetch(`${API_URL}/api/favoritas/${favoriteId}`, {
        method: "DELETE",
    });

    if (!response.ok) {
        throw new Error("No se pudo eliminar la película de favoritas");
    }
}