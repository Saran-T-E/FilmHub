import { useState, useEffect } from 'react'
import { useParams } from 'wouter'
import { motion } from 'framer-motion'
import { PageTransition } from '../components/shared/PageTransition'
import { MovieCard } from '../components/shared/MovieCard'
import { mockMovies } from '../lib/mockData'
import type { Movie } from '../models'
import { ChevronLeft, Bookmark, SlidersHorizontal } from 'lucide-react'

export default function WatchlistPage() {
  const { userId } = useParams()
  const [isLoading, setIsLoading] = useState(true)
  const [movies, setMovies] = useState<Movie[]>([])

  useEffect(() => {
    setTimeout(() => {
      setMovies(mockMovies.filter(m => m.isInWatchlist || Math.random() > 0.4))
      setIsLoading(false)
    }, 400)
  }, [userId])

  return (
    <PageTransition className="bg-background min-h-screen pb-8">
      <div className="flex items-center justify-between px-4 pt-12 pb-4 border-b border-border">
        <div className="flex items-center gap-3">
          <button onClick={() => history.back()} className="text-foreground p-1 -ml-1">
            <ChevronLeft size={24} />
          </button>
          <div className="flex items-center gap-2">
            <Bookmark size={18} className="text-primary" />
            <h2 className="text-base font-semibold text-foreground">Watchlist</h2>
          </div>
        </div>
        <button className="text-muted-foreground">
          <SlidersHorizontal size={18} />
        </button>
      </div>

      <div className="px-4 pt-4">
        {isLoading ? (
          <div className="grid grid-cols-3 gap-3">
            {[...Array(9)].map((_, i) => (
              <div key={i}>
                <div className="aspect-[2/3] skeleton rounded-xl" />
                <div className="h-3 w-full skeleton rounded mt-2" />
              </div>
            ))}
          </div>
        ) : movies.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <Bookmark size={40} className="text-muted-foreground/40 mb-4" />
            <h3 className="font-semibold text-foreground mb-1">Watchlist is empty</h3>
            <p className="text-sm text-muted-foreground">Save movies you want to watch later.</p>
          </div>
        ) : (
          <>
            <p className="text-xs text-muted-foreground mb-4">{movies.length} movie{movies.length !== 1 ? 's' : ''} saved</p>
            <div className="grid grid-cols-3 gap-3">
              {movies.map((movie, i) => (
                <motion.div key={movie.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.04 }}>
                  <MovieCard movie={movie} variant="poster" className="w-full" />
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </PageTransition>
  )
}
