import { useMemo, useState } from 'react'
import SearchBar from './components/SearchBar.jsx'
import GenreFilter from './components/GenreFilter.jsx'
import RatingFilter from './components/RatingFilter.jsx'
import MovieList from './components/MovieList.jsx'
import { getMoviesByGenre, searchMovies } from './services/movieService.js'
import './styles/global.css'

function App() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('')
  const [minRating, setMinRating] = useState('0')

  const fetchMovies = async (query, genre) => {
    setLoading(true)
    setError('')

    try {
      let results = []

      if (query) {
        results = await searchMovies(query)

        if (genre) {
          const genreId = Number(genre)
          results = results.filter((movie) => movie?.genre_ids?.includes(genreId))
        }
      } else if (genre) {
        results = await getMoviesByGenre(genre)
      }

      setMovies(results)
    } catch (apiError) {
      setMovies([])
      setError(apiError.message || 'Failed to fetch movies')
    } finally {
      setLoading(false)
    }
  }

  const filteredMovies = useMemo(() => {
    const ratingThreshold = Number(minRating)

    return movies.filter((movie) => {
      const rating = Number(movie?.vote_average ?? 0)
      return rating >= ratingThreshold
    })
  }, [movies, minRating])

  const handleSearch = async (query) => {
    const trimmedQuery = query.trim()
    setSearchQuery(trimmedQuery)

    if (!trimmedQuery && !selectedGenre) {
      setMovies([])
      setError('')
      return
    }

    await fetchMovies(trimmedQuery, selectedGenre)
  }

  const handleGenreChange = async (genre) => {
    setSelectedGenre(genre)

    if (!searchQuery && !genre) {
      setMovies([])
      setError('')
      return
    }

    await fetchMovies(searchQuery, genre)
  }

  return (
    <main className="app">
      <div className="app-container">
        <h1 className="app-title">Streamify</h1>

        <div className="controls">
          <SearchBar onSearch={handleSearch} isLoading={loading} />
          <GenreFilter selectedGenre={selectedGenre} onGenreChange={handleGenreChange} />
          <RatingFilter minRating={minRating} onRatingChange={setMinRating} />
        </div>

        {loading && <div className="spinner" aria-label="Loading" />}
        {!loading && error && <p className="status-message error-message">{error}</p>}
        {!loading && !error && (searchQuery || selectedGenre) && filteredMovies.length === 0 && (
          <p className="status-message">No results found</p>
        )}
        {!loading && !error && filteredMovies.length > 0 && <MovieList movies={filteredMovies} />}
      </div>
    </main>
  )
}

export default App
