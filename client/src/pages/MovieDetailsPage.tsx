import { useState, useEffect } from 'react'
import { useParams, Link } from 'wouter'
import { PageTransition } from '../components/shared/PageTransition'
import { mockMovies } from '../lib/mockData'
import { Star, Clock, Calendar, Bookmark, Heart, PlayCircle, MessageSquare, ChevronLeft } from 'lucide-react'
import { formatRuntime, formatYear, formatRating, cn } from '../lib/utils'

export default function MovieDetailsPage() {
  const { id } = useParams()
  const [isLoading, setIsLoading] = useState(true)
  const [movie, setMovie] = useState(mockMovies[0])
  const [isFavorite, setIsFavorite] = useState(false)
  const [isInWatchlist, setIsInWatchlist] = useState(false)

  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => {
      const found = mockMovies.find(m => m.id === id) || mockMovies[0]
      setMovie(found)
      setIsFavorite(found.isFavorite)
      setIsInWatchlist(found.isInWatchlist)
      setIsLoading(false)
    }, 600)
    return () => clearTimeout(timer)
  }, [id])

  if (isLoading) {
    return (
      <PageTransition className="pb-8 h-[100dvh] overflow-hidden">
        <div className="w-full aspect-video skeleton relative" />
        <div className="px-4 -mt-16 relative z-10 flex gap-4">
          <div className="w-28 aspect-[2/3] skeleton rounded-xl shadow-lg border-2 border-background shrink-0" />
          <div className="flex-1 mt-16 space-y-2">
            <div className="h-6 w-3/4 skeleton rounded" />
            <div className="h-4 w-1/2 skeleton rounded" />
          </div>
        </div>
        <div className="px-4 mt-8 space-y-4">
          <div className="h-20 w-full skeleton rounded-xl" />
          <div className="h-40 w-full skeleton rounded-xl" />
        </div>
      </PageTransition>
    )
  }

  return (
    <PageTransition className="pb-24 bg-background">
      {/* Back Button Overlay */}
      <Link href="/home">
        <div className="fixed top-safe-top left-4 z-50 bg-black/40 backdrop-blur-md p-2 rounded-full text-white cursor-pointer hover:bg-black/60 transition-colors mt-2">
          <ChevronLeft size={24} />
        </div>
      </Link>

      {/* Hero Backdrop Parallax effect wrapper */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-card">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10" />
        <img 
          src={movie.backdropPath || movie.posterPath || ''} 
          alt={`${movie.title} backdrop`} 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="px-4 relative z-20 -mt-16 sm:-mt-24">
        {/* Main Info Row */}
        <div className="flex items-end gap-4 mb-6">
          <div className="w-28 sm:w-36 aspect-[2/3] shrink-0 rounded-xl overflow-hidden shadow-2xl border border-border/50 bg-muted relative">
            {movie.posterPath ? (
              <img src={movie.posterPath} alt={movie.title} className="w-full h-full object-cover" />
            ) : null}
          </div>
          
          <div className="flex-1 pb-1">
            <h1 className="text-2xl sm:text-3xl font-display font-bold leading-tight mb-2">
              {movie.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground font-medium">
              <span className="flex items-center gap-1">
                <Calendar size={12} />
                {formatYear(movie.releaseDate)}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={12} />
                {formatRuntime(movie.runtime)}
              </span>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex items-center gap-3 mb-8">
          <button 
            className="flex-1 bg-primary text-primary-foreground py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-95 transition-transform"
          >
            <Star size={18} className="fill-current" />
            <span>Rate</span>
          </button>
          
          <button 
            onClick={() => setIsInWatchlist(!isInWatchlist)}
            className={cn(
              "p-3 rounded-xl border flex items-center justify-center active:scale-95 transition-all",
              isInWatchlist 
                ? "bg-primary/20 border-primary text-primary" 
                : "bg-secondary border-border text-secondary-foreground"
            )}
          >
            <Bookmark size={20} className={isInWatchlist ? "fill-current" : ""} />
          </button>

          <button 
            onClick={() => setIsFavorite(!isFavorite)}
            className={cn(
              "p-3 rounded-xl border flex items-center justify-center active:scale-95 transition-all",
              isFavorite 
                ? "bg-destructive/20 border-destructive text-destructive" 
                : "bg-secondary border-border text-secondary-foreground"
            )}
          >
            <Heart size={20} className={isFavorite ? "fill-current" : ""} />
          </button>
        </div>

        {/* Rating Row */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className="bg-card border border-border/50 rounded-xl p-4 flex flex-col items-center justify-center gap-1">
            <div className="text-2xl font-bold text-primary flex items-center gap-1">
              <span>{formatRating(movie.communityRating || movie.voteAverage)}</span>
              <span className="text-sm text-muted-foreground font-medium">/ 10</span>
            </div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">CineVerse Rating</div>
          </div>
          
          <Link href={`/movies/${movie.id}/chat`}>
            <div className="bg-card border border-border/50 rounded-xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer active:scale-95 transition-transform h-full">
              <MessageSquare size={24} className="text-primary" />
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Join Discussion</div>
            </div>
          </Link>
        </div>

        {/* Overview */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-3">Overview</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {movie.overview}
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {movie.genres.map(genre => (
              <span key={genre.id} className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium border border-border/50">
                {genre.name}
              </span>
            ))}
          </div>
        </div>

      </div>
    </PageTransition>
  )
}
