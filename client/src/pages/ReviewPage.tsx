import { useState, useEffect } from 'react'
import { useParams, Link } from 'wouter'
import { motion } from 'framer-motion'
import { PageTransition } from '../components/shared/PageTransition'
import { mockReviews, mockUsers } from '../lib/mockData'
import type { Review, Comment } from '../models'
import { ChevronLeft, Heart, MessageSquare, Flag, Star, Eye, EyeOff, Send, Loader2 } from 'lucide-react'
import { timeAgo, formatRating, getInitials, cn } from '../lib/utils'
import { useAuth } from '../contexts/AuthContext'

export default function ReviewPage() {
  const { id } = useParams()
  const { user: me } = useAuth()
  const [review, setReview] = useState<Review | null>(null)
  const [comments, setComments] = useState<Comment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isLiked, setIsLiked] = useState(false)
  const [likesCount, setLikesCount] = useState(0)
  const [showSpoilers, setShowSpoilers] = useState(false)
  const [commentInput, setCommentInput] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    setTimeout(() => {
      const found = mockReviews.find(r => r.id === id) || mockReviews[0]
      setReview(found)
      setIsLiked(found.isLiked)
      setLikesCount(found.likesCount)
      setComments([
        { id: 'cmt1', reviewId: found.id, userId: 'u2', user: mockUsers[1], content: 'Totally agree with your take on this. The director really outdid themselves.', createdAt: new Date(Date.now() - 3600000 * 5).toISOString(), updatedAt: new Date(Date.now() - 3600000 * 5).toISOString() },
        { id: 'cmt2', reviewId: found.id, userId: 'u1', user: mockUsers[0], content: 'Thank you! I felt the same way when I first watched it.', createdAt: new Date(Date.now() - 3600000 * 3).toISOString(), updatedAt: new Date(Date.now() - 3600000 * 3).toISOString() },
      ])
      setIsLoading(false)
    }, 400)
  }, [id])

  const toggleLike = () => {
    setIsLiked(l => {
      setLikesCount(c => l ? c - 1 : c + 1)
      return !l
    })
  }

  const submitComment = async () => {
    if (!commentInput.trim()) return
    setIsSubmitting(true)
    await new Promise(r => setTimeout(r, 500))
    const newComment: Comment = {
      id: `cmt${Date.now()}`,
      reviewId: review?.id || '',
      userId: me?.id || 'u1',
      user: mockUsers[0],
      content: commentInput.trim(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setComments(prev => [...prev, newComment])
    setCommentInput('')
    setIsSubmitting(false)
  }

  if (isLoading || !review) {
    return (
      <PageTransition className="bg-background min-h-screen px-4 pt-12">
        <div className="h-6 w-6 skeleton rounded-full mb-6" />
        <div className="flex gap-3 mb-6">
          <div className="w-10 h-10 skeleton rounded-full shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-32 skeleton rounded" />
            <div className="h-3 w-20 skeleton rounded" />
          </div>
        </div>
        <div className="space-y-2 mb-6">
          {[...Array(6)].map((_, i) => <div key={i} className="h-4 skeleton rounded" style={{ width: `${70 + Math.random() * 30}%` }} />)}
        </div>
      </PageTransition>
    )
  }

  return (
    <PageTransition className="bg-background min-h-screen pb-24">
      <div className="px-4 pt-12 pb-4">
        <button onClick={() => history.back()} className="flex items-center gap-1.5 text-muted-foreground mb-4">
          <ChevronLeft size={20} />
        </button>

        {/* Movie context */}
        {review.movie && (
          <Link href={`/movies/${review.movieId}`}>
            <div className="flex items-center gap-3 bg-card border border-border rounded-xl p-3 mb-5">
              <div className="w-10 h-14 rounded-lg overflow-hidden bg-muted shrink-0">
                {review.movie.posterPath && <img src={review.movie.posterPath} alt={review.movie.title} className="w-full h-full object-cover" />}
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Review of</p>
                <p className="text-sm font-semibold text-foreground">{review.movie.title}</p>
              </div>
            </div>
          </Link>
        )}

        {/* Author */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-muted border border-border shrink-0">
            {review.user.avatar
              ? <img src={review.user.avatar} alt={review.user.displayName} className="w-full h-full object-cover" />
              : <div className="w-full h-full flex items-center justify-center bg-primary text-primary-foreground text-sm font-bold">{getInitials(review.user.displayName)}</div>
            }
          </div>
          <div className="flex-1">
            <Link href={`/profile/${review.userId}`}>
              <p className="text-sm font-semibold text-foreground">{review.user.displayName}</p>
            </Link>
            <p className="text-xs text-muted-foreground">{timeAgo(review.createdAt)}</p>
          </div>
          {review.rating && (
            <div className="flex items-center gap-1 bg-primary/10 px-2.5 py-1 rounded-full">
              <Star size={12} className="fill-primary text-primary" />
              <span className="text-sm font-bold text-primary">{formatRating(review.rating)}</span>
            </div>
          )}
        </div>

        {/* Spoiler banner */}
        {review.hasSpoilers && !showSpoilers ? (
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 mb-4 text-center">
            <Eye size={20} className="text-yellow-500 mx-auto mb-2" />
            <p className="text-sm font-semibold text-foreground mb-1">Spoilers ahead</p>
            <p className="text-xs text-muted-foreground mb-3">This review contains plot details.</p>
            <button onClick={() => setShowSpoilers(true)} className="text-xs text-yellow-500 font-semibold">
              Show anyway
            </button>
          </div>
        ) : (
          <div className="mb-6">
            {review.hasSpoilers && (
              <button onClick={() => setShowSpoilers(false)} className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
                <EyeOff size={12} /> Hide spoilers
              </button>
            )}
            <p className="text-sm text-foreground leading-relaxed">{review.content}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-4 py-4 border-t border-b border-border mb-6">
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={toggleLike}
            data-testid="button-like-review"
            className={cn('flex items-center gap-2 text-sm font-medium transition-colors', isLiked ? 'text-rose-400' : 'text-muted-foreground')}
          >
            <Heart size={18} className={cn('transition-all', isLiked && 'fill-rose-400')} />
            {likesCount}
          </motion.button>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MessageSquare size={18} />
            {comments.length}
          </div>
          <button className="ml-auto text-muted-foreground">
            <Flag size={18} />
          </button>
        </div>

        {/* Comments */}
        <h3 className="text-sm font-semibold text-foreground mb-4">Comments</h3>
        <div className="space-y-4 mb-6">
          {comments.map((comment, i) => (
            <motion.div key={comment.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="flex gap-3">
              <div className="w-8 h-8 rounded-full overflow-hidden bg-muted shrink-0 border border-border">
                {comment.user.avatar
                  ? <img src={comment.user.avatar} alt={comment.user.displayName} className="w-full h-full object-cover" />
                  : <div className="w-full h-full flex items-center justify-center bg-primary text-primary-foreground text-[10px] font-bold">{getInitials(comment.user.displayName)}</div>
                }
              </div>
              <div className="flex-1 bg-card border border-border rounded-xl px-3 py-2.5">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-foreground">{comment.user.displayName}</span>
                  <span className="text-[10px] text-muted-foreground">{timeAgo(comment.createdAt)}</span>
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed">{comment.content}</p>
              </div>
            </motion.div>
          ))}
          {comments.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">No comments yet. Be first!</p>
          )}
        </div>

        {/* Comment input */}
        <div className="flex items-end gap-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">
            {getInitials(me?.displayName || 'U')}
          </div>
          <div className="flex-1 bg-card border border-border rounded-2xl flex items-end px-3 py-2 gap-2">
            <textarea
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
              rows={1}
              className="flex-1 bg-transparent text-sm text-foreground resize-none focus:outline-none max-h-24 placeholder:text-muted-foreground"
              placeholder="Add a comment..."
            />
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={submitComment}
            disabled={!commentInput.trim() || isSubmitting}
            className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center disabled:opacity-50"
          >
            {isSubmitting ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
          </motion.button>
        </div>
      </div>
    </PageTransition>
  )
}
