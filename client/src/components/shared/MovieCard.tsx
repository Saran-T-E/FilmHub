import { Link } from 'wouter'
import { motion } from 'framer-motion'
import { Star, Film } from 'lucide-react'
import type { Movie } from '../../models'
import { formatYear, formatRating, cn } from '../../lib/utils'

interface MovieCardProps {
  movie: Movie
  variant?: 'poster' | 'wide'
  className?: string
}

export function MovieCard({ movie, variant = 'poster', className }: MovieCardProps) {
  if (variant === 'wide') {
    return (
      <Link href={`/movies/${movie.id}`}>
        <motion.div
          whileTap={{ scale: 0.97 }}
          className={cn(
            'flex gap-3 bg-card border border-border/60 rounded-2xl overflow-hidden active:bg-muted/30 transition-colors',
            className
          )}
        >
          <div className="w-[72px] shrink-0 bg-muted relative overflow-hidden">
            {movie.posterPath ? (
              <img src={movie.posterPath} alt={movie.title} className="w-full h-full object-cover aspect-[2/3]" />
            ) : (
              <div className="w-full aspect-[2/3] flex items-center justify-center text-muted-foreground">
                <Film size={22} />
              </div>
            )}
          </div>
          <div className="py-3 pr-3 flex flex-col justify-center flex-1 min-w-0">
            <h3 className="font-semibold text-sm text-foreground line-clamp-1 mb-1">{movie.title}</h3>
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1.5">
              <span>{formatYear(movie.releaseDate)}</span>
              <span className="text-border">·</span>
              <div className="flex items-center gap-1 text-primary font-semibold">
                <Star size={11} className="fill-primary" />
                <span>{formatRating(movie.communityRating || movie.voteAverage)}</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{movie.overview}</p>
          </div>
        </motion.div>
      </Link>
    )
  }

  return (
    <Link href={`/movies/${movie.id}`}>
      <motion.div
        whileTap={{ scale: 0.94 }}
        className={cn('flex flex-col gap-1.5 w-[108px]', className)}
      >
        <div className="w-full aspect-[2/3] rounded-2xl overflow-hidden bg-muted relative shadow-md border border-white/5">
          {movie.posterPath ? (
            <img
              src={movie.posterPath}
              alt={movie.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              <Film size={28} />
            </div>
          )}
          {/* Gradient overlay at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/70 to-transparent" />
          {/* Rating badge */}
          <div className="absolute bottom-1.5 left-1.5 flex items-center gap-0.5 bg-black/50 backdrop-blur-sm px-1.5 py-0.5 rounded-md">
            <Star size={9} className="fill-primary text-primary" />
            <span className="text-[10px] font-bold text-white">
              {formatRating(movie.communityRating || movie.voteAverage)}
            </span>
          </div>
          {/* Watched indicator */}
          {movie.isWatched && (
            <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-primary flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-white rounded-full" />
            </div>
          )}
        </div>
        <div className="px-0.5">
          <h3 className="font-semibold text-xs text-foreground line-clamp-1 leading-tight">{movie.title}</h3>
          <p className="text-[10px] text-muted-foreground mt-0.5">{formatYear(movie.releaseDate)}</p>
        </div>
      </motion.div>
    </Link>
  )
}
