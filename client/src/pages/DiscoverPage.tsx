import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { PageTransition } from '../components/shared/PageTransition'
import { MovieCard } from '../components/shared/MovieCard'
import { mockMovies } from '../lib/mockData'
import type { Movie } from '../models'
import { Compass } from 'lucide-react'
import { cn } from '../lib/utils'

const GENRES = ['All', 'Action', 'Drama', 'Comedy', 'Horror', 'Science Fiction', 'Romance', 'Adventure', 'Thriller', 'Animation', 'History']
const LANGUAGES = ['All', 'English', 'French', 'Japanese', 'Korean', 'Spanish']
const YEARS = ['All', '2024', '2023', '2022', '2021', '2020', 'Earlier']

export default function DiscoverPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [movies, setMovies] = useState<Movie[]>([])
  const [genre, setGenre] = useState('All')
  const [language, setLanguage] = useState('All')
  const [year, setYear] = useState('All')

  useEffect(() => {
    setIsLoading(true)
    setTimeout(() => {
      setMovies(mockMovies)
      setIsLoading(false)
    }, 400)
  }, [])

  const filtered = movies.filter(m => {
    const matchGenre = genre === 'All' || m.genres.some(g => g.name === genre)
    const matchLang = language === 'All' || m.language === language.toLowerCase().slice(0, 2)
    const movieYear = new Date(m.releaseDate).getFullYear().toString()
    const matchYear = year === 'All' || (year === 'Earlier' ? parseInt(movieYear) < 2020 : movieYear === year)
    return matchGenre && matchLang && matchYear
  })

  return (
    <PageTransition className="bg-background min-h-screen">
      <div className="px-4 pt-12 pb-2">
        <div className="flex items-center gap-2 mb-6">
          <Compass size={22} className="text-primary" />
          <h1 className="text-2xl font-bold text-foreground">Discover</h1>
        </div>

        {/* Genre Filter */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Genre</p>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {GENRES.map(g => (
              <button
                key={g}
                onClick={() => setGenre(g)}
                className={cn(
                  'shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all border',
                  genre === g
                    ? 'bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/30'
                    : 'bg-card text-muted-foreground border-border'
                )}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Year Filter */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Year</p>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {YEARS.map(y => (
              <button
                key={y}
                onClick={() => setYear(y)}
                className={cn(
                  'shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all border',
                  year === y
                    ? 'bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/30'
                    : 'bg-card text-muted-foreground border-border'
                )}
              >
                {y}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 pb-8">
        {isLoading ? (
          <div className="grid grid-cols-3 gap-3">
            {[...Array(9)].map((_, i) => (
              <div key={i}>
                <div className="aspect-[2/3] skeleton rounded-xl" />
                <div className="h-3 w-full skeleton rounded mt-2" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <Compass size={40} className="text-muted-foreground/40 mb-4" />
            <h3 className="font-semibold text-foreground mb-1">No movies found</h3>
            <p className="text-sm text-muted-foreground">Try changing your filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-3">
            {filtered.map((movie, i) => (
              <motion.div key={movie.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.03 }}
                className="flex flex-col gap-1.5"
              >
                <MovieCard movie={movie} variant="poster" className="w-full" />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  )
}
