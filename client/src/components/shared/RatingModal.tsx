import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, X, Check, Trash2 } from 'lucide-react'
import { cn } from '../../lib/utils'

interface RatingModalProps {
  isOpen: boolean
  onClose: () => void
  onRate: (rating: number) => void
  onRemove?: () => void
  currentRating: number | null
  movieTitle: string
  posterPath?: string | null
}

const LABELS: Record<number, string> = {
  0.5: 'Abysmal',
  1: 'Terrible',
  1.5: 'Very Bad',
  2: 'Bad',
  2.5: 'Poor',
  3: 'Below Average',
  3.5: 'Average',
  4: 'Above Average',
  4.5: 'Good',
  5: 'Very Good',
  5.5: 'Great',
  6: 'Really Great',
  6.5: 'Excellent',
  7: 'Superb',
  7.5: 'Brilliant',
  8: 'Amazing',
  8.5: 'Spectacular',
  9: 'Outstanding',
  9.5: 'Masterpiece',
  10: 'Perfect',
}

export function RatingModal({ isOpen, onClose, onRate, onRemove, currentRating, movieTitle, posterPath }: RatingModalProps) {
  const [hovered, setHovered] = useState<number | null>(null)
  const [selected, setSelected] = useState<number | null>(currentRating)

  const displayed = hovered ?? selected
  const stars = Array.from({ length: 10 }, (_, i) => i + 1)

  const handleStarInteraction = useCallback((starValue: number, isHalf: boolean) => {
    const value = isHalf ? starValue - 0.5 : starValue
    return value
  }, [])

  const getStarFill = (starIndex: number) => {
    const val = displayed ?? 0
    const full = Math.floor(val)
    const isHalf = val % 1 !== 0

    if (starIndex <= full) return 'full'
    if (starIndex === full + 1 && isHalf) return 'half'
    return 'empty'
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, starIndex: number) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const isHalf = x < rect.width / 2
    setHovered(handleStarInteraction(starIndex, isHalf))
  }

  const handleClick = (e: React.MouseEvent<HTMLDivElement>, starIndex: number) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const isHalf = x < rect.width / 2
    const val = handleStarInteraction(starIndex, isHalf)
    setSelected(val)
  }

  const handleConfirm = () => {
    if (selected !== null) {
      onRate(selected)
      onClose()
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-50 bg-card border border-border rounded-t-3xl px-6 pt-5 pb-10"
          >
            {/* Handle */}
            <div className="w-10 h-1 bg-border rounded-full mx-auto mb-5" />

            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-3">
                {posterPath && (
                  <div className="w-12 aspect-[2/3] rounded-lg overflow-hidden bg-muted shrink-0">
                    <img src={posterPath} alt={movieTitle} className="w-full h-full object-cover" />
                  </div>
                )}
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-0.5">Rate this film</p>
                  <h3 className="font-bold text-foreground text-base leading-tight line-clamp-2">{movieTitle}</h3>
                </div>
              </div>
              <button onClick={onClose} className="text-muted-foreground p-1 -mr-1">
                <X size={20} />
              </button>
            </div>

            {/* Stars */}
            <div
              className="flex justify-center gap-1 mb-4"
              onMouseLeave={() => setHovered(null)}
            >
              {stars.map(i => {
                const fill = getStarFill(i)
                return (
                  <div
                    key={i}
                    className="relative cursor-pointer p-1 select-none"
                    onMouseMove={(e) => handleMouseMove(e, i)}
                    onClick={(e) => handleClick(e, i)}
                  >
                    <motion.div whileTap={{ scale: 0.85 }} transition={{ duration: 0.1 }}>
                      <Star
                        size={28}
                        className={cn(
                          'transition-colors duration-75',
                          fill === 'full' ? 'text-primary fill-primary' :
                          fill === 'half' ? 'text-primary' :
                          'text-border fill-transparent'
                        )}
                      />
                      {fill === 'half' && (
                        <div className="absolute inset-0 overflow-hidden" style={{ width: '50%', left: '4px' }}>
                          <Star size={28} className="text-primary fill-primary" />
                        </div>
                      )}
                    </motion.div>
                  </div>
                )
              })}
            </div>

            {/* Rating label */}
            <div className="text-center mb-6 h-8 flex items-center justify-center">
              <AnimatePresence mode="wait">
                {displayed !== null ? (
                  <motion.div
                    key={displayed}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.12 }}
                    className="flex items-center gap-2"
                  >
                    <span className="text-2xl font-bold text-primary">{displayed}</span>
                    <span className="text-sm text-muted-foreground font-medium">/ 10</span>
                    <span className="text-sm text-muted-foreground">— {LABELS[displayed]}</span>
                  </motion.div>
                ) : (
                  <motion.p
                    key="prompt"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-sm text-muted-foreground"
                  >
                    Tap a star to rate
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              {(currentRating !== null || selected !== null) && onRemove && (
                <button
                  onClick={() => { onRemove(); onClose() }}
                  className="flex items-center gap-1.5 px-4 py-3 rounded-xl border border-border text-muted-foreground text-sm font-medium"
                >
                  <Trash2 size={15} />
                  Remove
                </button>
              )}
              <button
                onClick={handleConfirm}
                disabled={selected === null}
                className={cn(
                  'flex-1 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all',
                  selected !== null
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25'
                    : 'bg-muted text-muted-foreground cursor-not-allowed'
                )}
              >
                <Check size={16} />
                Save Rating
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
