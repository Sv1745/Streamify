const genres = [
  { id: '', name: 'All Genres' },
  { id: '28', name: 'Action' },
  { id: '35', name: 'Comedy' },
  { id: '18', name: 'Drama' },
  { id: '27', name: 'Horror' },
  { id: '10749', name: 'Romance' },
  { id: '878', name: 'Sci-Fi' },
  { id: '53', name: 'Thriller' },
]

function GenreFilter({ selectedGenre, onGenreChange }) {
  return (
    <select
      className="filter-select"
      value={selectedGenre}
      onChange={(event) => onGenreChange(event.target.value)}
    >
      {genres.map((genre) => (
        <option key={genre.id || 'all'} value={genre.id}>
          {genre.name}
        </option>
      ))}
    </select>
  )
}

export default GenreFilter
