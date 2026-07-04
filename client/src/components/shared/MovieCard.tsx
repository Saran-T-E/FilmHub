import { Link } from 'wouter'
import { motion } from 'framer-motion'
import { Star, Image as ImageIcon } from 'lucide-react'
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
          whileTap={{ scale: 0.98 }}
          className={cn("flex gap-3 bg-card border border-border/50 rounded-xl overflow-hidden", className)}
        >
          <div className="w-24 shrink-0 bg-muted aspect-[2/3] relative">
            {movie.posterPath ? (
              <img src={movie.posterPath} alt={movie.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                <ImageIcon size={24} />
              </div>
            )}
          </div>
          <div className="py-3 pr-3 flex flex-col justify-center flex-1">
            <h3 className="font-semibold text-sm line-clamp-1">{movie.title}</h3>
            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
              <span>{formatYear(movie.releaseDate)}</span>
              <span>•</span>
              <div className="flex items-center gap-1 text-primary font-medium">
                <Star size={12} className="fill-current" />
                <span>{formatRating(movie.communityRating || movie.voteAverage)}</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed">
              {movie.overview}
            </p>
          </div>
        </motion.div>
      </Link>
    )
  }

  return (
    <Link href={`/movies/${movie.id}`}>
      <motion.div
        whileTap={{ scale: 0.95 }}
        className={cn("flex flex-col gap-2 w-32", className)}
      >
        <div className="w-full aspect-[2/3] rounded-xl overflow-hidden bg-muted relative shadow-sm border border-border/50">
          {movie.posterPath ? (
            <img src={movie.posterPath} alt={movie.title} className="w-full h-full object-cover transition-transform hover:scale-105" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              <ImageIcon size={32} />
            </div>
          )}
          <div className="absolute top-2 right-2 bg-background/80 backdrop-blur-md px-1.5 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 text-primary">
            <Star size={10} className="fill-current" />
            <span>{formatRating(movie.communityRating || movie.voteAverage)}</span>
          </div>
        </div>
        <div>
          <h3 className="font-medium text-xs line-clamp-1">{movie.title}</h3>
          <p className="text-[10px] text-muted-foreground mt-0.5">{formatYear(movie.releaseDate)}</p>
        </div>
      </motion.div>
    </Link>
  )
}
