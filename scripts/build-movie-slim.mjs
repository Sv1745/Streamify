import fs from 'node:fs'
import path from 'node:path'
import Papa from 'papaparse'

const inputPath = path.resolve('public', 'TMDB_movie_dataset_v11.csv')
const outputPath = path.resolve('public', 'movies.slim.json')

const GENRE_NAME_TO_ID = {
  Action: 28,
  Adventure: 12,
  Animation: 16,
  Comedy: 35,
  Crime: 80,
  Documentary: 99,
  Drama: 18,
  Family: 10751,
  Fantasy: 14,
  History: 36,
  Horror: 27,
  Music: 10402,
  Mystery: 9648,
  Romance: 10749,
  'Science Fiction': 878,
  'Sci-Fi': 878,
  Thriller: 53,
  War: 10752,
  Western: 37,
}

const toNumber = (value) => {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

const extractGenreIds = (genreValue) => {
  if (!genreValue) {
    return []
  }

  const names = String(genreValue)
    .split(',')
    .map((name) => name.trim())
    .filter(Boolean)

  const ids = names
    .map((name) => GENRE_NAME_TO_ID[name])
    .filter((id) => Number.isFinite(id))

  return Array.from(new Set(ids))
}

const mapRowToMovie = (row) => {
  const title = (row.title || row.original_title || '').trim()
  if (!title) {
    return null
  }

  return {
    id: row.id || title,
    title,
    poster_path: row.poster_path || '',
    vote_average: toNumber(row.vote_average),
    popularity: toNumber(row.popularity),
    genre_ids: extractGenreIds(row.genres || row.genre_ids),
  }
}

if (!fs.existsSync(inputPath)) {
  console.error(`Input file not found: ${inputPath}`)
  process.exit(1)
}

const movies = []
let rowCount = 0

const csvStream = fs.createReadStream(inputPath, { encoding: 'utf8' })
const parserStream = Papa.parse(Papa.NODE_STREAM_INPUT, {
  header: true,
  skipEmptyLines: true,
})

parserStream.on('data', (row) => {
  rowCount += 1
  const movie = mapRowToMovie(row)
  if (movie) {
    movies.push(movie)
  }

  if (rowCount % 200000 === 0) {
    console.log(`Processed rows: ${rowCount}`)
  }
})

parserStream.on('finish', () => {
  fs.writeFileSync(outputPath, JSON.stringify(movies))
  console.log(`Done. Rows read: ${rowCount}`)
  console.log(`Movies written: ${movies.length}`)
  console.log(`Output: ${outputPath}`)
})

parserStream.on('error', (error) => {
  console.error('Parsing failed:', error.message)
  process.exit(1)
})

csvStream.pipe(parserStream)
