import { useState, useEffect } from 'react'
import { useParams, Link } from 'wouter'
import { motion, AnimatePresence } from 'framer-motion'
import { PageTransition } from '../components/shared/PageTransition'
import { RatingModal } from '../components/shared/RatingModal'
import { MovieCard } from '../components/shared/MovieCard'
import moviesService from '../services/movies.service'
import type { MovieDetails } from '../models'
import {
  Star, Clock, Calendar, Bookmark, Heart,
  MessageSquare, ChevronLeft, Globe, User,
  Film, Users, ThumbsUp, Eye
} from 'lucide-react'
import { formatRuntime, formatYear, formatRating, formatCount, timeAgo, cn } from '../lib/utils'

function DetailSkeleton() {
  return (
    <PageTransition className="bg-background pb-8">
      <div className="w-full h-72 skeleton" />
      <div className="px-4 -mt-20 relative z-10 flex gap-4 mb-5">
        <div className="w-28 aspect-[2/3] skeleton rounded-xl shadow-lg shrink-0" />
        <div className="flex-1 mt-20 space-y-2.5">
          <div className="h-6 w-4/5 skeleton rounded" />
          <div className="h-4 w-3/5 skeleton rounded" />
          <div className="h-3 w-2/5 skeleton rounded" />
        </div>
      </div>
      <div className="px-4 space-y-3">
        <div className="h-14 w-full skeleton rounded-2xl" />
        <div className="h-28 w-full skeleton rounded-2xl" />
        <div className="h-36 w-full skeleton rounded-2xl" />
      </div>
    </PageTransition>
  )
}

const LANG_MAP: Record<string, string> = {
  en: 'English', fr: 'French', ja: 'Japanese', ko: 'Korean', es: 'Spanish', de: 'German', it: 'Italian',
}

export default function MovieDetailsPage() {
  const { id } = useParams()
  const [isLoading, setIsLoading] = useState(true)
  const [movie, setMovie] = useState<MovieDetails | null>(null)
  const [isFavorite, setIsFavorite] = useState(false)
  const [isInWatchlist, setIsInWatchlist] = useState(false)
  const [isWatched, setIsWatched] = useState(false)
  const [userRating, setUserRating] = useState<number | null>(null)
  const [showRating, setShowRating] = useState(false)

  useEffect(() => {
    setIsLoading(true)
    moviesService.getById(id || 'm1').then(data => {
      setMovie(data)
      setIsFavorite(data.isFavorite)
      setIsInWatchlist(data.isInWatchlist)
      setIsWatched(data.isWatched)
      setUserRating(data.userRating)
      setIsLoading(false)
    })
  }, [id])

  const handleRate = async (rating: number) => {
    setUserRating(rating)
    setIsWatched(true)
    if (movie) moviesService.rateMovie(movie.id, rating)
  }

  const handleRemoveRating = async () => {
    setUserRating(null)
    if (movie) moviesService.removeRating(movie.id)
  }

  const toggleWatchlist = () => {
    const next = !isInWatchlist
    setIsInWatchlist(next)
    if (movie) next ? moviesService.addToWatchlist(movie.id) : moviesService.removeFromWatchlist(movie.id)
  }

  const toggleFavorite = () => {
    const next = !isFavorite
    setIsFavorite(next)
    if (movie) next ? moviesService.addFavorite(movie.id) : moviesService.removeFavorite(movie.id)
  }

  if (isLoading || !movie) return <DetailSkeleton />

  return (
    <PageTransition className="bg-background pb-28">
      {/* Back button */}
      <Link href="/home">
        <motion.div
          whileTap={{ scale: 0.92 }}
          className="fixed top-4 left-4 z-50 bg-black/50 backdrop-blur-md w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg"
        >
          <ChevronLeft size={22} />
        </motion.div>
      </Link>

      {/* Hero */}
      <div className="relative w-full h-72 overflow-hidden bg-muted">
        <img
          src={movie.backdropPath || movie.posterPath || ''}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-black/20" />
      </div>

      {/* Poster + title row */}
      <div className="px-4 -mt-20 relative z-10">
        <div className="flex gap-4 items-end mb-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="w-[110px] aspect-[2/3] shrink-0 rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-muted"
          >
            {movie.posterPath && (
              <img src={movie.posterPath} alt={movie.title} className="w-full h-full object-cover" />
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="flex-1 pb-1 min-w-0"
          >
            <h1 className="text-xl font-bold leading-tight mb-2 text-foreground">{movie.title}</h1>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar size={11} />{formatYear(movie.releaseDate)}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={11} />{formatRuntime(movie.runtime)}
              </span>
              {movie.language && (
                <span className="flex items-center gap-1">
                  <Globe size={11} />{LANG_MAP[movie.language] ?? movie.language.toUpperCase()}
                </span>
              )}
              {movie.director && (
                <span className="flex items-center gap-1 text-foreground/70">
                  <Film size={11} />{movie.director}
                </span>
              )}
            </div>
          </motion.div>
        </div>

        {/* Action bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2.5 mb-6"
        >
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowRating(true)}
            className={cn(
              'flex-1 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 text-sm transition-all',
              userRating
                ? 'bg-primary/15 border border-primary text-primary'
                : 'bg-primary text-primary-foreground shadow-lg shadow-primary/25'
            )}
          >
            <Star size={16} className={userRating ? 'fill-primary' : 'fill-white'} />
            {userRating ? `Your Rating: ${userRating}` : 'Rate Film'}
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={toggleWatchlist}
            className={cn(
              'w-12 h-12 rounded-2xl border flex items-center justify-center transition-all',
              isInWatchlist
                ? 'bg-primary/15 border-primary text-primary'
                : 'bg-card border-border text-muted-foreground'
            )}
          >
            <Bookmark size={20} className={isInWatchlist ? 'fill-primary' : ''} />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={toggleFavorite}
            className={cn(
              'w-12 h-12 rounded-2xl border flex items-center justify-center transition-all',
              isFavorite
                ? 'bg-rose-500/15 border-rose-500/50 text-rose-400'
                : 'bg-card border-border text-muted-foreground'
            )}
          >
            <Heart size={20} className={isFavorite ? 'fill-rose-400' : ''} />
          </motion.button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="grid grid-cols-3 gap-2.5 mb-6"
        >
          <div className="bg-card border border-border/60 rounded-2xl p-3.5 flex flex-col items-center gap-1">
            <div className="flex items-center gap-1">
              <Star size={14} className="fill-primary text-primary" />
              <span className="text-lg font-bold text-foreground">
                {formatRating(movie.communityRating || movie.voteAverage)}
              </span>
            </div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold text-center">Community</p>
          </div>

          <div className="bg-card border border-border/60 rounded-2xl p-3.5 flex flex-col items-center gap-1">
            <div className="flex items-center gap-1">
              <Users size={14} className="text-blue-400" />
              <span className="text-lg font-bold text-foreground">
                {formatCount(movie.communityRatingsCount || movie.voteCount)}
              </span>
            </div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold text-center">Ratings</p>
          </div>

          <Link href={`/movies/${movie.id}/chat`}>
            <motion.div
              whileTap={{ scale: 0.95 }}
              className="bg-card border border-border/60 rounded-2xl p-3.5 flex flex-col items-center gap-1 h-full cursor-pointer"
            >
              <MessageSquare size={14} className="text-primary" />
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold text-center">Discuss</p>
            </motion.div>
          </Link>
        </motion.div>

        {/* Genres */}
        <div className="flex flex-wrap gap-2 mb-6">
          {movie.genres.map(genre => (
            <span
              key={genre.id}
              className="px-3 py-1.5 rounded-full bg-secondary border border-border/50 text-xs font-semibold text-secondary-foreground"
            >
              {genre.name}
            </span>
          ))}
        </div>

        {/* Overview */}
        <ExpandableText text={movie.overview} />

        {/* Cast */}
        {movie.cast && movie.cast.length > 0 && (
          <section className="mb-6">
            <h3 className="text-base font-bold text-foreground mb-3">Cast</h3>
            <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide -mx-4 px-4">
              {movie.cast.map(member => (
                <div key={member.id} className="shrink-0 flex flex-col items-center gap-1.5 w-16">
                  <div className="w-14 h-14 rounded-full bg-muted border border-border flex items-center justify-center overflow-hidden">
                    {member.profilePath
                      ? <img src={member.profilePath} alt={member.name} className="w-full h-full object-cover" />
                      : <User size={20} className="text-muted-foreground" />
                    }
                  </div>
                  <p className="text-[10px] font-semibold text-foreground text-center line-clamp-2 leading-tight">{member.name}</p>
                  <p className="text-[10px] text-muted-foreground text-center line-clamp-1">{member.character}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Reviews */}
        {movie.reviewsPreview && movie.reviewsPreview.length > 0 && (
          <section className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-foreground">Reviews</h3>
              <span className="text-xs text-primary font-medium">See all</span>
            </div>
            <div className="space-y-3">
              {movie.reviewsPreview.map(review => (
                <Link key={review.id} href={`/reviews/${review.id}`}>
                  <motion.div
                    whileTap={{ scale: 0.98 }}
                    className="bg-card border border-border/60 rounded-2xl p-4"
                  >
                    <div className="flex items-center gap-2.5 mb-2.5">
                      <div className="w-8 h-8 rounded-full overflow-hidden bg-muted border border-border shrink-0">
                        {review.user.avatar
                          ? <img src={review.user.avatar} alt={review.user.displayName} className="w-full h-full object-cover" />
                          : <div className="w-full h-full bg-primary flex items-center justify-center text-[10px] font-bold text-primary-foreground">{review.user.displayName[0]}</div>
                        }
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-foreground">{review.user.displayName}</p>
                        <p className="text-[10px] text-muted-foreground">{timeAgo(review.createdAt)}</p>
                      </div>
                      {review.rating && (
                        <div className="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded-lg">
                          <Star size={10} className="fill-primary text-primary" />
                          <span className="text-xs font-bold text-primary">{review.rating}</span>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{review.content}</p>
                    <div className="flex items-center gap-3 mt-2.5 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><ThumbsUp size={11} />{formatCount(review.likesCount)}</span>
                      <span className="flex items-center gap-1"><MessageSquare size={11} />{review.commentsCount}</span>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Similar movies */}
        {movie.similarMovies && movie.similarMovies.length > 0 && (
          <section>
            <h3 className="text-base font-bold text-foreground mb-3">More Like This</h3>
            <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide -mx-4 px-4">
              {movie.similarMovies.map(m => (
                <div key={m.id} className="shrink-0">
                  <MovieCard movie={m} variant="poster" />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Rating modal */}
      <RatingModal
        isOpen={showRating}
        onClose={() => setShowRating(false)}
        onRate={handleRate}
        onRemove={userRating !== null ? handleRemoveRating : undefined}
        currentRating={userRating}
        movieTitle={movie.title}
        posterPath={movie.posterPath}
      />
    </PageTransition>
  )
}

function ExpandableText({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false)
  const isLong = text.length > 180

  return (
    <div className="mb-6">
      <h3 className="text-base font-bold text-foreground mb-2">Overview</h3>
      <p className={cn('text-sm text-muted-foreground leading-relaxed', !expanded && isLong && 'line-clamp-4')}>
        {text}
      </p>
      {isLong && (
        <button
          onClick={() => setExpanded(e => !e)}
          className="text-xs text-primary font-semibold mt-1.5"
        >
          {expanded ? 'Show less' : 'Read more'}
        </button>
      )}
    </div>
  )
}
