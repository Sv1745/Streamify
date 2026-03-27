const ratingOptions = [
  { value: '0', label: 'All Ratings' },
  { value: '5', label: '5+' },
  { value: '6', label: '6+' },
  { value: '7', label: '7+' },
  { value: '8', label: '8+' },
  { value: '9', label: '9+' },
]

function RatingFilter({ minRating, onRatingChange }) {
  return (
    <select
      className="filter-select"
      value={minRating}
      onChange={(event) => onRatingChange(event.target.value)}
    >
      {ratingOptions.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}

export default RatingFilter
