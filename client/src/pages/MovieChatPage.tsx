import { useState, useEffect, useRef } from 'react'
import { useParams, Link } from 'wouter'
import { motion, AnimatePresence } from 'framer-motion'
import { PageTransition } from '../components/shared/PageTransition'
import { mockChatMessages, mockMovies, mockUsers } from '../lib/mockData'
import type { ChatMessage, Movie } from '../models'
import { ChevronLeft, Send, Smile, Paperclip, Users, MoreHorizontal } from 'lucide-react'
import { timeAgo, getInitials, cn } from '../lib/utils'
import { useAuth } from '../contexts/AuthContext'

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 px-4">
      <div className="w-7 h-7 rounded-full bg-muted border border-border overflow-hidden shrink-0">
        <img src={mockUsers[1].avatar || ''} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="bg-card border border-border rounded-2xl rounded-bl-sm px-3 py-2.5">
        <div className="flex items-center gap-1">
          {[0, 0.2, 0.4].map((delay, i) => (
            <motion.div
              key={i}
              className="w-1.5 h-1.5 bg-muted-foreground rounded-full"
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 0.8, delay }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function MovieChatPage() {
  const { id } = useParams()
  const { user: me } = useAuth()
  const [movie, setMovie] = useState<Movie | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [onlineCount] = useState(14)
  const bottomRef = useRef<HTMLDivElement>(null)
  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const found = mockMovies.find(m => m.id === id) || mockMovies[0]
    setMovie(found)
    const extra: ChatMessage[] = [
      { id: 'c2', movieId: found.id, userId: 'u1', user: mockUsers[0], content: 'The cinematography in this film is absolutely breathtaking.', imageUrl: null, createdAt: new Date(Date.now() - 3600000 * 20).toISOString(), isOwn: true },
      { id: 'c3', movieId: found.id, userId: 'u2', user: mockUsers[1], content: 'Agreed! The sound design too. Haunting and beautiful at the same time.', imageUrl: null, createdAt: new Date(Date.now() - 3600000 * 19).toISOString(), isOwn: false },
      { id: 'c4', movieId: found.id, userId: 'u1', user: mockUsers[0], content: 'Has anyone read the book? Curious how faithful this adaptation is.', imageUrl: null, createdAt: new Date(Date.now() - 3600000 * 10).toISOString(), isOwn: true },
      { id: 'c5', movieId: found.id, userId: 'u2', user: mockUsers[1], content: 'Very faithful! Some things work even better on screen.', imageUrl: null, createdAt: new Date(Date.now() - 3600000 * 8).toISOString(), isOwn: false },
    ]
    setMessages([...mockChatMessages, ...extra].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()))

    // Show typing indicator after a delay
    setTimeout(() => setIsTyping(true), 3000)
    setTimeout(() => setIsTyping(false), 6000)
  }, [id])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const sendMessage = () => {
    if (!input.trim()) return
    const newMsg: ChatMessage = {
      id: `c${Date.now()}`,
      movieId: id || '',
      userId: me?.id || 'u1',
      user: mockUsers[0],
      content: input.trim(),
      imageUrl: null,
      createdAt: new Date().toISOString(),
      isOwn: true,
    }
    setMessages(prev => [...prev, newMsg])
    setInput('')

    // Simulate a reply after a delay
    setTimeout(() => setIsTyping(true), 1500)
    setTimeout(() => {
      setIsTyping(false)
      const replies = [
        'Great point!',
        'Totally agree with that.',
        'I had the same thought while watching.',
        'Interesting perspective!',
      ]
      const reply: ChatMessage = {
        id: `r${Date.now()}`,
        movieId: id || '',
        userId: 'u2',
        user: mockUsers[1],
        content: replies[Math.floor(Math.random() * replies.length)],
        imageUrl: null,
        createdAt: new Date().toISOString(),
        isOwn: false,
      }
      setMessages(prev => [...prev, reply])
    }, 4000)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const shouldShowAvatar = (index: number) => {
    const msg = messages[index]
    const next = messages[index + 1]
    if (msg.isOwn) return false
    return !next || next.userId !== msg.userId
  }

  const shouldShowTime = (index: number) => {
    const msg = messages[index]
    const prev = messages[index - 1]
    if (!prev) return true
    return new Date(msg.createdAt).getTime() - new Date(prev.createdAt).getTime() > 1000 * 60 * 15
  }

  return (
    <PageTransition className="flex flex-col h-[100dvh] bg-background">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-12 pb-3 bg-background/95 backdrop-blur-sm border-b border-border shrink-0">
        <Link href={`/movies/${id}`}>
          <button className="text-foreground p-1 -ml-1">
            <ChevronLeft size={24} />
          </button>
        </Link>
        <div className="w-9 h-9 rounded-lg overflow-hidden bg-muted shrink-0">
          {movie?.posterPath && <img src={movie.posterPath} alt={movie.title} className="w-full h-full object-cover" />}
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-sm font-semibold text-foreground line-clamp-1">{movie?.title} Chat</h2>
          <div className="flex items-center gap-1 text-xs text-green-400">
            <div className="w-1.5 h-1.5 bg-green-400 rounded-full" />
            <span>{onlineCount} watching</span>
          </div>
        </div>
        <button className="text-muted-foreground p-1">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
        {messages.map((msg, i) => (
          <div key={msg.id}>
            {shouldShowTime(i) && (
              <div className="flex justify-center my-4">
                <span className="text-[10px] text-muted-foreground bg-muted/60 px-3 py-1 rounded-full">
                  {timeAgo(msg.createdAt)}
                </span>
              </div>
            )}
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.2 }}
              className={cn('flex items-end gap-2 mb-1', msg.isOwn ? 'flex-row-reverse' : 'flex-row')}
            >
              {!msg.isOwn && (
                <div className={cn('w-7 h-7 rounded-full bg-muted overflow-hidden border border-border shrink-0', !shouldShowAvatar(i) && 'invisible')}>
                  {msg.user.avatar
                    ? <img src={msg.user.avatar} alt={msg.user.displayName} className="w-full h-full object-cover" />
                    : <div className="w-full h-full flex items-center justify-center text-[10px] font-bold bg-primary text-primary-foreground">{getInitials(msg.user.displayName)}</div>
                  }
                </div>
              )}
              <div className={cn(
                'max-w-[75%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed',
                msg.isOwn
                  ? 'bg-primary text-primary-foreground rounded-br-sm'
                  : 'bg-card border border-border text-foreground rounded-bl-sm'
              )}>
                {!msg.isOwn && shouldShowAvatar(i) && (
                  <p className="text-[10px] font-semibold text-primary mb-1 -mt-0.5">{msg.user.displayName}</p>
                )}
                {msg.content}
              </div>
            </motion.div>
          </div>
        ))}

        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
            >
              <TypingIndicator />
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 pb-safe-bottom border-t border-border bg-background shrink-0" style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom, 0px))' }}>
        <div className="flex items-end gap-2">
          <button className="text-muted-foreground p-2 shrink-0">
            <Paperclip size={20} />
          </button>
          <div className="flex-1 bg-card border border-border rounded-2xl flex items-end px-3 py-2 gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              data-testid="input-chat-message"
              rows={1}
              className="flex-1 bg-transparent text-sm text-foreground resize-none focus:outline-none max-h-24 placeholder:text-muted-foreground"
              placeholder="Message..."
            />
            <button className="text-muted-foreground shrink-0 pb-0.5">
              <Smile size={18} />
            </button>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={sendMessage}
            disabled={!input.trim()}
            data-testid="button-send-message"
            className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 disabled:opacity-50 shadow-md shadow-primary/30"
          >
            <Send size={16} />
          </motion.button>
        </div>
      </div>
    </PageTransition>
  )
}
