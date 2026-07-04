import { useState, useEffect } from 'react'
import { useParams, Link, useLocation } from 'wouter'
import { motion } from 'framer-motion'
import { PageTransition } from '../components/shared/PageTransition'
import { MovieCard } from '../components/shared/MovieCard'
import { mockUsers, mockMovies, mockReviews } from '../lib/mockData'
import type { User, Movie, Review } from '../models'
import { Settings, UserPlus, UserMinus, Star, Film, MessageSquare, Heart, Clock, Bookmark, ChevronLeft, ChevronRight } from 'lucide-react'
import { formatCount, formatRating, timeAgo, getInitials, cn } from '../lib/utils'
import { useAuth } from '../contexts/AuthContext'

type Tab = 'recent' | 'favorites' | 'reviews' | 'ratings' | 'watchlist'
const TABS: { id: Tab; label: string }[] = [
  { id: 'recent', label: 'Recent' },
  { id: 'favorites', label: 'Favorites' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'ratings', label: 'Ratings' },
  { id: 'watchlist', label: 'Watchlist' },
]

function StatItem({ label, value, href }: { label: string; value: number; href?: string }) {
  const content = (
    <div className="flex flex-col items-center">
      <span className="text-lg font-bold text-foreground">{formatCount(value)}</span>
      <span className="text-xs text-muted-foreground mt-0.5">{label}</span>
    </div>
  )
  if (href) return <Link href={href}><button>{content}</button></Link>
  return content
}

export default function ProfilePage() {
  const { userId } = useParams()
  const [, setLocation] = useLocation()
  const { user: me } = useAuth()
  const [isLoading, setIsLoading] = useState(true)
  const [profile, setProfile] = useState<User | null>(null)
  const [isFollowing, setIsFollowing] = useState(false)
  const [tab, setTab] = useState<Tab>('recent')
  const [movies, setMovies] = useState<Movie[]>([])
  const [reviews, setReviews] = useState<Review[]>([])

  const isMe = !userId || userId === me?.id || userId === 'u1'

  useEffect(() => {
    setIsLoading(true)
    setTimeout(() => {
      const found = mockUsers.find(u => u.id === userId) || mockUsers[0]
      setProfile(found)
      setIsFollowing(found.isFollowing || false)
      setMovies([...mockMovies].sort(() => Math.random() - 0.5))
      setReviews(mockReviews)
      setIsLoading(false)
    }, 400)
  }, [userId])

  const toggleFollow = () => setIsFollowing(f => !f)

  if (isLoading || !profile) {
    return (
      <PageTransition className="bg-background min-h-screen">
        <div className="h-36 skeleton" />
        <div className="px-4 -mt-10 flex items-end justify-between mb-4">
          <div className="w-20 h-20 skeleton rounded-full border-4 border-background" />
          <div className="h-9 w-24 skeleton rounded-full" />
        </div>
        <div className="px-4 space-y-2">
          <div className="h-5 w-40 skeleton rounded" />
          <div className="h-3 w-28 skeleton rounded" />
          <div className="h-12 w-full skeleton rounded" />
        </div>
      </PageTransition>
    )
  }

  const tabContent = () => {
    switch (tab) {
      case 'recent':
      case 'favorites':
      case 'ratings':
      case 'watchlist':
        return (
          <div className="grid grid-cols-3 gap-3">
            {movies.slice(0, 9).map((m, i) => (
              <motion.div key={m.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}>
                <MovieCard movie={m} variant="poster" className="w-full" />
              </motion.div>
            ))}
          </div>
        )
      case 'reviews':
        return (
          <div className="space-y-3">
            {reviews.length === 0 ? (
              <div className="flex flex-col items-center py-10 text-center">
                <MessageSquare size={32} className="text-muted-foreground/40 mb-3" />
                <p className="text-sm text-muted-foreground">No reviews yet.</p>
              </div>
            ) : (
              reviews.map((review, i) => (
                <motion.div key={review.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                  <Link href={`/reviews/${review.id}`}>
                    <div className="bg-card border border-border rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded overflow-hidden bg-muted">
                          {review.movie?.posterPath && (
                            <img src={review.movie.posterPath} alt={review.movie.title} className="w-full h-full object-cover" />
                          )}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-foreground line-clamp-1">{review.movie?.title}</p>
                          <p className="text-[10px] text-muted-foreground">{timeAgo(review.createdAt)}</p>
                        </div>
                        {review.rating && (
                          <div className="ml-auto flex items-center gap-1 text-primary text-xs font-semibold">
                            <Star size={11} className="fill-current" />
                            {formatRating(review.rating)}
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">{review.content}</p>
                      <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Heart size={11} /> {review.likesCount}</span>
                        <span className="flex items-center gap-1"><MessageSquare size={11} /> {review.commentsCount}</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))
            )}
          </div>
        )
    }
  }

  return (
    <PageTransition className="bg-background min-h-screen pb-8">
      {/* Back button for other profiles */}
      {!isMe && (
        <button onClick={() => setLocation('/home')}
          className="fixed top-4 left-4 z-50 bg-black/40 backdrop-blur-md p-2 rounded-full text-white">
          <ChevronLeft size={22} />
        </button>
      )}

      {/* Cover Image */}
      <div className="relative h-40 bg-card overflow-hidden">
        {profile.coverImage ? (
          <img src={profile.coverImage} alt="cover" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/30 to-primary/5" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        {isMe && (
          <Link href="/settings">
            <button className="absolute top-4 right-4 bg-black/40 backdrop-blur-md p-2 rounded-full text-white">
              <Settings size={18} />
            </button>
          </Link>
        )}
      </div>

      {/* Avatar + Action */}
      <div className="px-4 -mt-12 flex items-end justify-between mb-4 relative z-10">
        <div className="w-20 h-20 rounded-full border-4 border-background bg-muted overflow-hidden shadow-lg">
          {profile.avatar ? (
            <img src={profile.avatar} alt={profile.displayName} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-primary text-primary-foreground text-xl font-bold">
              {getInitials(profile.displayName)}
            </div>
          )}
        </div>
        {isMe ? (
          <Link href="/edit-profile">
            <button className="px-4 py-2 border border-border rounded-full text-sm font-medium text-foreground">
              Edit Profile
            </button>
          </Link>
        ) : (
          <button
            onClick={toggleFollow}
            data-testid="button-follow"
            className={cn(
              'flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all',
              isFollowing
                ? 'border border-border text-foreground'
                : 'bg-primary text-primary-foreground shadow-sm shadow-primary/30'
            )}
          >
            {isFollowing ? <><UserMinus size={14} /> Following</> : <><UserPlus size={14} /> Follow</>}
          </button>
        )}
      </div>

      {/* Info */}
      <div className="px-4 mb-5">
        <h1 className="text-xl font-bold text-foreground">{profile.displayName}</h1>
        <p className="text-sm text-muted-foreground mb-2">@{profile.username}</p>
        {profile.bio && (
          <p className="text-sm text-foreground/80 leading-relaxed">{profile.bio}</p>
        )}
      </div>

      {/* Stats */}
      <div className="px-4 mb-6">
        <div className="bg-card border border-border rounded-2xl p-4 grid grid-cols-4 divide-x divide-border">
          <StatItem label="Films" value={profile.moviesWatchedCount} />
          <Link href={`/profile/${userId || 'u1'}/followers`}>
            <div className="flex flex-col items-center cursor-pointer">
              <span className="text-lg font-bold text-foreground">{formatCount(profile.followersCount)}</span>
              <span className="text-xs text-muted-foreground mt-0.5">Followers</span>
            </div>
          </Link>
          <div className="flex flex-col items-center">
            <span className="text-lg font-bold text-foreground">{formatCount(profile.followingCount)}</span>
            <span className="text-xs text-muted-foreground mt-0.5">Following</span>
          </div>
          <StatItem label="Reviews" value={profile.reviewsCount} />
        </div>
      </div>

      {/* Watchlist quick link */}
      <div className="px-4 mb-6">
        <Link href={`/profile/${userId || 'u1'}/watchlist`}>
          <div className="flex items-center justify-between bg-card border border-border rounded-xl px-4 py-3">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <Bookmark size={16} className="text-primary" />
              Watchlist
            </div>
            <ChevronRight size={16} className="text-muted-foreground" />
          </div>
        </Link>
      </div>

      {/* Tabs */}
      <div className="px-4 mb-4">
        <div className="flex gap-1 bg-card border border-border rounded-xl p-1 overflow-x-auto scrollbar-hide">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                'shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                tab === t.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4">
        {tabContent()}
      </div>
    </PageTransition>
  )
}
