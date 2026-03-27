import { useState } from 'react'

function SearchBar({ onSearch, isLoading }) {
  const [query, setQuery] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!onSearch || isLoading) {
      return
    }

    onSearch(query.trim())
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search movies by title"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <button type="submit" disabled={isLoading}>
        Search
      </button>
    </form>
  )
}

export default SearchBar
