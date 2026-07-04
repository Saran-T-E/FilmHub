import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'wouter'
import { PageTransition } from '../components/shared/PageTransition'
import { mockNotifications, mockUsers } from '../lib/mockData'
import type { Notification } from '../models'
import { Bell, Heart, MessageSquare, UserPlus, AtSign, CheckCheck } from 'lucide-react'
import { timeAgo, cn } from '../lib/utils'

function NotificationIcon({ type }: { type: Notification['type'] }) {
  const map = {
    like: { icon: Heart, color: 'text-rose-400 bg-rose-400/10' },
    comment: { icon: MessageSquare, color: 'text-blue-400 bg-blue-400/10' },
    follow: { icon: UserPlus, color: 'text-green-400 bg-green-400/10' },
    reply: { icon: AtSign, color: 'text-purple-400 bg-purple-400/10' },
    watchlist: { icon: Bell, color: 'text-yellow-400 bg-yellow-400/10' },
    review: { icon: MessageSquare, color: 'text-primary bg-primary/10' },
  }
  const { icon: Icon, color } = map[type] || { icon: Bell, color: 'text-muted-foreground bg-muted' }
  return (
    <div className={cn('w-8 h-8 rounded-full flex items-center justify-center shrink-0', color)}>
      <Icon size={15} />
    </div>
  )
}

export default function NotificationsPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [notifications, setNotifications] = useState<Notification[]>([])

  useEffect(() => {
    setTimeout(() => {
      // Expand mock notifications
      const extras: Notification[] = [
        {
          id: 'n2', type: 'follow', actorId: 'u2', actor: mockUsers[1],
          targetId: 'u1', targetType: 'user',
          message: 'started following you', isRead: false,
          createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
        },
        {
          id: 'n3', type: 'comment', actorId: 'u2', actor: mockUsers[1],
          targetId: 'r1', targetType: 'review',
          message: 'commented on your review of Dune: Part Two', isRead: true,
          createdAt: new Date(Date.now() - 86400000).toISOString()
        },
        {
          id: 'n4', type: 'like', actorId: 'u2', actor: mockUsers[1],
          targetId: 'r1', targetType: 'review',
          message: 'liked your review', isRead: true,
          createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
        },
        {
          id: 'n5', type: 'review', actorId: 'u2', actor: mockUsers[1],
          targetId: 'm2', targetType: 'movie',
          message: 'reviewed Oppenheimer — you might like it', isRead: true,
          createdAt: new Date(Date.now() - 86400000 * 3).toISOString()
        },
      ]
      setNotifications([...mockNotifications, ...extras])
      setIsLoading(false)
    }, 400)
  }, [])

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })))
  }

  const unreadCount = notifications.filter(n => !n.isRead).length

  return (
    <PageTransition className="bg-background min-h-screen">
      <div className="flex items-center justify-between px-4 pt-12 pb-4">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
          {unreadCount > 0 && (
            <span className="bg-primary text-primary-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            data-testid="button-mark-all-read"
            className="flex items-center gap-1.5 text-xs text-primary font-medium"
          >
            <CheckCheck size={14} />
            Mark all read
          </button>
        )}
      </div>

      <div className="px-4 pb-8">
        {isLoading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-3 py-2">
                <div className="w-10 h-10 skeleton rounded-full shrink-0" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3.5 skeleton rounded w-4/5" />
                  <div className="h-3 skeleton rounded w-1/3" />
                </div>
              </div>
            ))}
          </div>
        ) : notifications.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <Bell size={40} className="text-muted-foreground/40 mb-4" />
            <h3 className="font-semibold text-foreground mb-1">All caught up</h3>
            <p className="text-sm text-muted-foreground">No new notifications right now.</p>
          </div>
        ) : (
          <div className="space-y-1">
            {notifications.map((notif, i) => (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className={cn(
                  'flex items-center gap-3 py-3 px-3 rounded-xl transition-colors',
                  !notif.isRead ? 'bg-primary/5 border border-primary/10' : 'bg-transparent'
                )}
              >
                <div className="relative">
                  <img
                    src={notif.actor.avatar || ''}
                    alt={notif.actor.displayName}
                    className="w-10 h-10 rounded-full object-cover bg-muted border border-border"
                  />
                  <div className="absolute -bottom-1 -right-1">
                    <NotificationIcon type={notif.type} />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground leading-snug">
                    <span className="font-semibold">{notif.actor.displayName}</span>{' '}
                    {notif.message}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{timeAgo(notif.createdAt)}</p>
                </div>
                {!notif.isRead && (
                  <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  )
}
