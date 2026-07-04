import { useState, useEffect } from 'react'
import { Link } from 'wouter'
import { motion } from 'framer-motion'
import { PageTransition } from '../components/shared/PageTransition'
import { MovieCard } from '../components/shared/MovieCard'
import { mockMovies, mockUsers } from '../lib/mockData'
import type { Movie } from '../models'
import { Bell, Star, ChevronRight, Play } from 'lucide-react'
import { formatYear, formatRating } from '../lib/utils'
import { useAuth } from '../contexts/AuthContext'

function SectionSkeleton() {
  return (
    <div className="flex gap-3 px-4 overflow-hidden">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="shrink-0 w-32">
          <div className="w-32 aspect-[2/3] skeleton rounded-xl" />
          <div className="h-3 w-20 skeleton rounded mt-2" />
          <div className="h-2 w-12 skeleton rounded mt-1" />
        </div>
      ))}
    </div>
  )
}

function HeroSkeleton() {
  return <div className="mx-4 h-56 skeleton rounded-2xl" />
}

interface SectionProps {
  title: string
  movies: Movie[]
  isLoading: boolean
  viewAllHref?: string
}

function MovieSection({ title, movies, isLoading, viewAllHref }: SectionProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-4">
        <h2 className="text-base font-semibold text-foreground">{title}</h2>
        {viewAllHref && (
          <Link href={viewAllHref}>
            <button className="flex items-center gap-0.5 text-xs text-primary font-medium">
              See all <ChevronRight size={14} />
            </button>
          </Link>
        )}
      </div>
      {isLoading ? (
        <SectionSkeleton />
      ) : (
        <div className="flex gap-3 px-4 overflow-x-auto pb-1 scrollbar-hide">
          {movies.map((movie, i) => (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              className="shrink-0"
            >
              <MovieCard movie={movie} variant="poster" />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function HomePage() {
  const { user } = useAuth()
  const [isLoading, setIsLoading] = useState(true)
  const [heroMovie, setHeroMovie] = useState<Movie | null>(null)
  const [trending, setTrending] = useState<Movie[]>([])
  const [popular, setPopular] = useState<Movie[]>([])
  const [topRated, setTopRated] = useState<Movie[]>([])
  const [upcoming, setUpcoming] = useState<Movie[]>([])
  const [recent, setRecent] = useState<Movie[]>([])

  useEffect(() => {
    const timer = setTimeout(() => {
      const shuffled = [...mockMovies].sort(() => Math.random() - 0.5)
      setHeroMovie(mockMovies[1])
      setTrending(shuffled.slice(0, 6))
      setPopular([...mockMovies].reverse().slice(0, 6))
      setTopRated([...mockMovies].sort((a, b) => b.voteAverage - a.voteAverage).slice(0, 6))
      setUpcoming(shuffled.slice(0, 5))
      setRecent(shuffled.slice(1, 6))
      setIsLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <PageTransition className="bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-12 pb-4">
        <div>
          <p className="text-xs text-muted-foreground">Good evening</p>
          <h1 className="text-xl font-bold text-foreground">
            {user?.displayName?.split(' ')[0] ?? 'Cinephile'}
          </h1>
        </div>
        <Link href="/notifications">
          <button
            data-testid="button-notifications"
            className="relative w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center"
          >
            <Bell size={18} className="text-foreground" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
          </button>
        </Link>
      </div>

      {/* Hero */}
      <div className="px-4 mb-6">
        {isLoading || !heroMovie ? (
          <HeroSkeleton />
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <Link href={`/movies/${heroMovie.id}`}>
              <div className="relative h-56 rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={heroMovie.backdropPath || heroMovie.posterPath || ''}
                  alt={heroMovie.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-primary bg-primary/15 px-2 py-0.5 rounded-full">
                      Featured
                    </span>
                    {heroMovie.genres.slice(0, 2).map(g => (
                      <span key={g.id} className="text-[10px] text-white/70 bg-white/10 px-2 py-0.5 rounded-full">
                        {g.name}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-white font-bold text-lg leading-tight">{heroMovie.title}</h2>
                  <div className="flex items-center justify-between mt-1.5">
                    <div className="flex items-center gap-1 text-white/70 text-xs">
                      <Star size={11} className="fill-primary text-primary" />
                      <span className="text-white font-semibold">
                        {formatRating(heroMovie.communityRating || heroMovie.voteAverage)}
                      </span>
                      <span>• {formatYear(heroMovie.releaseDate)}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-primary rounded-full px-3 py-1.5 text-white text-xs font-semibold shadow-lg shadow-primary/30">
                      <Play size={11} className="fill-white" />
                      Details
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        )}
      </div>

      {/* Sections */}
      <div className="space-y-8 pb-6">
        <MovieSection title="Trending Now" movies={trending} isLoading={isLoading} viewAllHref="/discover" />
        <MovieSection title="Popular Movies" movies={popular} isLoading={isLoading} viewAllHref="/discover" />
        <MovieSection title="Top Rated" movies={topRated} isLoading={isLoading} viewAllHref="/discover" />
        <MovieSection title="Upcoming Releases" movies={upcoming} isLoading={isLoading} viewAllHref="/discover" />
        <MovieSection title="Recently Released" movies={recent} isLoading={isLoading} viewAllHref="/discover" />
      </div>
    </PageTransition>
  )
}
