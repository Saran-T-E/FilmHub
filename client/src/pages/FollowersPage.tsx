import { useState, useEffect } from 'react'
import { useParams, Link } from 'wouter'
import { motion } from 'framer-motion'
import { PageTransition } from '../components/shared/PageTransition'
import { mockUsers } from '../lib/mockData'
import type { User } from '../models'
import { ChevronLeft, UserPlus, UserMinus, Users } from 'lucide-react'
import { formatCount, getInitials, cn } from '../lib/utils'

type Tab = 'followers' | 'following'

function UserRow({ user, onToggleFollow }: { user: User & { isFollowing?: boolean }; onToggleFollow: (id: string) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-3 py-3"
    >
      <Link href={`/profile/${user.id}`}>
        <div className="w-11 h-11 rounded-full overflow-hidden bg-muted border border-border shrink-0">
          {user.avatar
            ? <img src={user.avatar} alt={user.displayName} className="w-full h-full object-cover" />
            : <div className="w-full h-full flex items-center justify-center bg-primary text-primary-foreground font-bold">{getInitials(user.displayName)}</div>
          }
        </div>
      </Link>
      <div className="flex-1 min-w-0">
        <Link href={`/profile/${user.id}`}>
          <p className="text-sm font-semibold text-foreground line-clamp-1">{user.displayName}</p>
        </Link>
        <p className="text-xs text-muted-foreground">@{user.username} · {formatCount(user.moviesWatchedCount)} films</p>
      </div>
      <button
        onClick={() => onToggleFollow(user.id)}
        className={cn(
          'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border',
          user.isFollowing
            ? 'border-border text-muted-foreground'
            : 'bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/30'
        )}
      >
        {user.isFollowing ? <><UserMinus size={12} /> Unfollow</> : <><UserPlus size={12} /> Follow</>}
      </button>
    </motion.div>
  )
}

export default function FollowersPage() {
  const { userId } = useParams()
  const [tab, setTab] = useState<Tab>('followers')
  const [isLoading, setIsLoading] = useState(true)
  const [followers, setFollowers] = useState<(User & { isFollowing?: boolean })[]>([])
  const [following, setFollowing] = useState<(User & { isFollowing?: boolean })[]>([])

  useEffect(() => {
    setTimeout(() => {
      const extraUsers: User[] = [
        { ...mockUsers[1], id: 'u3', username: 'filmfan42', displayName: 'Chris Moore', moviesWatchedCount: 520, followersCount: 234, followingCount: 189, reviewsCount: 67, isFollowing: false },
        { ...mockUsers[0], id: 'u4', username: 'arthouse', displayName: 'Elena Vasquez', moviesWatchedCount: 890, followersCount: 1204, followingCount: 340, reviewsCount: 203, isFollowing: true },
        { ...mockUsers[1], id: 'u5', username: 'kubrickite', displayName: 'James Park', moviesWatchedCount: 1200, followersCount: 567, followingCount: 90, reviewsCount: 142, isFollowing: false },
      ]
      setFollowers([...mockUsers, ...extraUsers].map(u => ({ ...u, isFollowing: u.isFollowing ?? false })))
      setFollowing([...extraUsers].map(u => ({ ...u, isFollowing: true })))
      setIsLoading(false)
    }, 400)
  }, [userId])

  const toggleFollow = (id: string) => {
    setFollowers(prev => prev.map(u => u.id === id ? { ...u, isFollowing: !u.isFollowing } : u))
    setFollowing(prev => prev.map(u => u.id === id ? { ...u, isFollowing: !u.isFollowing } : u))
  }

  const list = tab === 'followers' ? followers : following

  return (
    <PageTransition className="bg-background min-h-screen">
      <div className="flex items-center gap-3 px-4 pt-12 pb-3 border-b border-border">
        <button onClick={() => history.back()} className="text-foreground p-1 -ml-1">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-base font-semibold text-foreground">Connections</h2>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border">
        {(['followers', 'following'] as Tab[]).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              'flex-1 py-3 text-sm font-medium capitalize transition-colors border-b-2',
              tab === t ? 'text-primary border-primary' : 'text-muted-foreground border-transparent'
            )}
          >
            {t} {t === 'followers' ? `(${followers.length})` : `(${following.length})`}
          </button>
        ))}
      </div>

      <div className="px-4 pb-8">
        {isLoading ? (
          <div className="space-y-4 pt-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-11 h-11 skeleton rounded-full" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-4 w-36 skeleton rounded" />
                  <div className="h-3 w-24 skeleton rounded" />
                </div>
                <div className="h-7 w-20 skeleton rounded-full" />
              </div>
            ))}
          </div>
        ) : list.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <Users size={40} className="text-muted-foreground/40 mb-4" />
            <h3 className="font-semibold text-foreground mb-1">No {tab} yet</h3>
            <p className="text-sm text-muted-foreground">Discover other cinephiles to connect with.</p>
          </div>
        ) : (
          <div className="divide-y divide-border/50">
            {list.map((user, i) => (
              <motion.div key={user.id} transition={{ delay: i * 0.04 }}>
                <UserRow user={user} onToggleFollow={toggleFollow} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  )
}
