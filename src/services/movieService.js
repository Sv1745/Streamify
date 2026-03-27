import axios from 'axios'

const BASE_URL = 'https://api.themoviedb.org/3'
const API_KEY = import.meta.env.VITE_TMDB_API_KEY

const movieApi = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
})

const extractMovies = (response) => {
  const results = response?.data?.results
  return Array.isArray(results) ? results : []
}

const getErrorMessage = (error) => {
  if (error.response?.status === 401) {
    return 'TMDB API authorization failed. Check VITE_TMDB_API_KEY.'
  }

  if (error.response?.data?.status_message) {
    return error.response.data.status_message
  }

  return error.message || 'Failed to fetch movie data.'
}

const requestMovies = async (endpoint, params = {}) => {
  if (!API_KEY) {
    throw new Error('Missing TMDB API key. Set VITE_TMDB_API_KEY in your environment.')
  }

  try {
    const response = await movieApi.get(endpoint, {
      params: {
        api_key: API_KEY,
        ...params,
      },
    })

    return extractMovies(response)
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

const getGenreIdByName = async (genreName) => {
  if (!API_KEY) {
    throw new Error('Missing TMDB API key. Set VITE_TMDB_API_KEY in your environment.')
  }

  try {
    const response = await movieApi.get('/genre/movie/list', {
      params: {
        api_key: API_KEY,
      },
    })

    const genres = response?.data?.genres
    if (!Array.isArray(genres) || genres.length === 0) {
      return null
    }

    const match = genres.find(
      (genre) => genre?.name?.toLowerCase() === genreName.toLowerCase(),
    )

    return match?.id ?? null
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const searchMovies = async (query) => {
  if (!query || !query.trim()) {
    return []
  }

  return requestMovies('/search/movie', {
    query: query.trim(),
  })
}

export const getMoviesByGenre = async (genre) => {
  if (genre === null || genre === undefined || genre === '') {
    return []
  }

  let genreId = genre

  if (typeof genre === 'string' && Number.isNaN(Number(genre))) {
    genreId = await getGenreIdByName(genre.trim())
  }

  if (!genreId) {
    return []
  }

  return requestMovies('/discover/movie', {
    with_genres: genreId,
    sort_by: 'popularity.desc',
  })
}

export const getPopularMovies = async () => {
  return requestMovies('/movie/popular')
}
