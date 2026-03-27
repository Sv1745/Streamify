function MovieCard({ movie }) {
  const title = movie?.title || 'Untitled'
  const rating = movie?.vote_average ? movie.vote_average.toFixed(1) : 'N/A'
  const posterPath = movie?.poster_path
  const posterUrl = posterPath
    ? `https://image.tmdb.org/t/p/w500${posterPath}`
    : 'https://via.placeholder.com/200x300?text=No+Image'

  return (
    <article className="movie-card">
      <img className="movie-poster" src={posterUrl} alt={title} />
      <h3 className="movie-title">{title}</h3>
      <p className="movie-rating">Rating: {rating}</p>
    </article>
  )
}

export default MovieCard
