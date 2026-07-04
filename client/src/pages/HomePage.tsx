import { useState, useEffect } from 'react'
import { Link } from 'wouter'
import { motion } from 'framer-motion'
import { PageTransition } from '../components/shared/PageTransition'
import { MovieCard } from '../components/shared/MovieCard'
import moviesService from '../services/movies.service'
import type { Movie } from '../models'
import { Bell, Star, ChevronRight, TrendingUp, Award, Clock, Clapperboard } from 'lucide-react'
import { formatYear, formatRating } from '../lib/utils'
import { useAuth } from '../contexts/AuthContext'

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  if (h < 21) return 'Good evening'
  return 'Late night cinema?'
}

function SectionSkeleton() {
  return (
    <div className="flex gap-3 px-4 overflow-hidden">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="shrink-0 w-[108px]">
          <div className="w-[108px] aspect-[2/3] skeleton rounded-2xl" />
          <div className="h-3 w-20 skeleton rounded mt-2" />
          <div className="h-2 w-12 skeleton rounded mt-1" />
        </div>
      ))}
    </div>
  )
}

function HeroSkeleton() {
  return <div className="mx-4 h-60 skeleton rounded-3xl" />
}

interface SectionProps {
  title: string
  icon?: React.ReactNode
  movies: Movie[]
  isLoading: boolean
  viewAllHref?: string
}

function MovieSection({ title, icon, movies, isLoading, viewAllHref }: SectionProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          {icon}
          <h2 className="text-sm font-bold text-foreground">{title}</h2>
        </div>
        {viewAllHref && (
          <Link href={viewAllHref}>
            <button className="flex items-center gap-0.5 text-xs text-primary font-semibold">
              All <ChevronRight size={13} />
            </button>
          </Link>
        )}
      </div>
      {isLoading ? (
        <SectionSkeleton />
      ) : (
        <div className="flex gap-3 px-4 overflow-x-auto pb-2 scrollbar-hide">
          {movies.map((movie, i) => (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04, duration: 0.3 }}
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
  const [topRated, setTopRated] = useState<Movie[]>([])
  const [recent, setRecent] = useState<Movie[]>([])
  const [popular, setPopular] = useState<Movie[]>([])

  useEffect(() => {
    Promise.all([
      moviesService.getTrending(),
      moviesService.getTopRated(),
      moviesService.getRecentlyReleased(),
      moviesService.getPopular(),
    ]).then(([trendingRes, topRes, recentRes, popularRes]) => {
      setHeroMovie(trendingRes.data[0])
      setTrending(trendingRes.data.slice(1, 7))
      setTopRated(topRes.data.slice(0, 6))
      setRecent(recentRes.data.slice(0, 6))
      setPopular(popularRes.data.slice(0, 6))
      setIsLoading(false)
    })
  }, [])

  return (
    <PageTransition className="bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-12 pb-5">
        <div>
          <p className="text-xs text-muted-foreground font-medium">{getGreeting()}</p>
          <h1 className="text-xl font-bold text-foreground tracking-tight">
            {user?.displayName?.split(' ')[0] ?? 'Cinephile'} 
            <span className="text-primary">.</span>
          </h1>
        </div>
        <Link href="/notifications">
          <motion.button
            whileTap={{ scale: 0.9 }}
            data-testid="button-notifications"
            className="relative w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center"
          >
            <Bell size={17} className="text-foreground" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full ring-2 ring-background" />
          </motion.button>
        </Link>
      </div>

      {/* Hero Featured */}
      <div className="px-4 mb-7">
        {isLoading || !heroMovie ? (
          <HeroSkeleton />
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <Link href={`/movies/${heroMovie.id}`}>
              <motion.div whileTap={{ scale: 0.98 }} className="relative h-60 rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={heroMovie.backdropPath || heroMovie.posterPath || ''}
                  alt={heroMovie.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent" />
                
                {/* Top badge */}
                <div className="absolute top-3 left-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/90 bg-primary/90 backdrop-blur-sm px-2.5 py-1 rounded-full">
                    Featured
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    {heroMovie.genres.slice(0, 2).map(g => (
                      <span key={g.id} className="text-[10px] text-white/70 bg-white/10 backdrop-blur-sm px-2 py-0.5 rounded-full font-medium">
                        {g.name}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-white font-bold text-xl leading-tight mb-1.5">{heroMovie.title}</h2>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-white/70 text-xs">
                      <div className="flex items-center gap-1">
                        <Star size={11} className="fill-primary text-primary" />
                        <span className="text-white font-bold">
                          {formatRating(heroMovie.communityRating || heroMovie.voteAverage)}
                        </span>
                      </div>
                      <span>•</span>
                      <span>{formatYear(heroMovie.releaseDate)}</span>
                      {heroMovie.director && (
                        <>
                          <span>•</span>
                          <span className="truncate max-w-[120px]">{heroMovie.director}</span>
                        </>
                      )}
                    </div>
                    <div className="bg-primary/90 backdrop-blur-sm rounded-full px-3 py-1.5 text-white text-xs font-bold shadow-lg shadow-primary/30">
                      View
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          </motion.div>
        )}
      </div>

      {/* Content sections */}
      <div className="space-y-8 pb-6">
        <MovieSection
          title="Trending Now"
          icon={<TrendingUp size={14} className="text-primary" />}
          movies={trending}
          isLoading={isLoading}
          viewAllHref="/discover"
        />
        <MovieSection
          title="Top Rated"
          icon={<Award size={14} className="text-amber-400" />}
          movies={topRated}
          isLoading={isLoading}
          viewAllHref="/discover"
        />
        <MovieSection
          title="Recently Released"
          icon={<Clock size={14} className="text-blue-400" />}
          movies={recent}
          isLoading={isLoading}
          viewAllHref="/discover"
        />
        <MovieSection
          title="Popular Picks"
          icon={<Clapperboard size={14} className="text-purple-400" />}
          movies={popular}
          isLoading={isLoading}
          viewAllHref="/discover"
        />
      </div>
    </PageTransition>
  )
}
