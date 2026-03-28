import axios from 'axios'

const DATASET_PATH = '/movies.slim.json'

let moviesCache = null
let moviesPromise = null

const loadMovies = async () => {
  if (moviesCache) {
    return moviesCache
  }

  if (!moviesPromise) {
    moviesPromise = axios
      .get(DATASET_PATH)
      .then((response) => {
        if (!Array.isArray(response.data)) {
          throw new Error('Failed to fetch movies')
        }

        moviesCache = response.data
        return moviesCache
      })
      .catch((error) => {
        moviesPromise = null

        if (error.response?.status === 404) {
          throw new Error('Movie index file not found. Run: node scripts/build-movie-slim.mjs')
        }

        throw new Error('Failed to fetch movies')
      })
  }

  return moviesPromise
}

export const searchMovies = async (query) => {
  const normalizedQuery = query?.trim().toLowerCase()
  if (!normalizedQuery) {
    return []
  }

  const movies = await loadMovies()

  return movies
    .filter((movie) => movie?.title?.toLowerCase().includes(normalizedQuery))
    .slice(0, 500)
}

export const getMoviesByGenre = async (genre) => {
  if (!genre) {
    return []
  }

  const genreId = Number(genre)
  if (!Number.isFinite(genreId)) {
    return []
  }

  const movies = await loadMovies()

  return movies
    .filter((movie) => Array.isArray(movie.genre_ids) && movie.genre_ids.includes(genreId))
    .slice(0, 800)
}

export const getPopularMovies = async () => {
  const movies = await loadMovies()

  return [...movies]
    .sort((a, b) => Number(b.popularity || 0) - Number(a.popularity || 0))
    .slice(0, 100)
}
