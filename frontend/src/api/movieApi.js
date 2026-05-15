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