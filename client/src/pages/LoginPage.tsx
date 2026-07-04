import { useState } from 'react'
import { Link } from 'wouter'
import { motion } from 'framer-motion'
import { PageTransition } from '../components/shared/PageTransition'
import { useAuth } from '../contexts/AuthContext'
import { Mail, Lock, ArrowRight, Loader2, Eye, EyeOff } from 'lucide-react'

const POSTERS = [
  'https://picsum.photos/120/180?random=31',
  'https://picsum.photos/120/180?random=32',
  'https://picsum.photos/120/180?random=33',
  'https://picsum.photos/120/180?random=34',
  'https://picsum.photos/120/180?random=35',
  'https://picsum.photos/120/180?random=36',
]

export default function LoginPage() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    try {
      await login(email, password)
    } catch {
      setError('Invalid credentials. Please try again.')
      setIsLoading(false)
    }
  }

  return (
    <PageTransition className="min-h-screen flex flex-col relative overflow-hidden bg-background">
      {/* Background atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-15%] left-[-5%] w-[80%] h-[55%] bg-primary/15 blur-[100px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[40%] bg-primary/8 blur-[80px] rounded-full" />
      </div>

      {/* Poster strip */}
      <div className="relative h-52 overflow-hidden shrink-0">
        <div className="absolute inset-0 flex gap-2 items-end pb-0">
          {POSTERS.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              style={{ transform: `rotate(${(i % 2 === 0 ? -1 : 1) * (1 + i * 0.5)}deg)` }}
              className="shrink-0 w-[72px] h-[108px] rounded-xl overflow-hidden shadow-2xl border border-white/10"
            >
              <img src={src} alt="" className="w-full h-full object-cover" loading="eager" />
            </motion.div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background" />
      </div>

      {/* Form area */}
      <div className="flex-1 flex flex-col justify-start px-6 pb-10 z-10 -mt-4">
        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-black text-foreground tracking-tight leading-none mb-1">
            Cine<span className="text-primary">Verse</span>
          </h1>
          <p className="text-sm text-muted-foreground">Your social film diary. Track. Review. Connect.</p>
        </motion.div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 p-3.5 bg-destructive/15 border border-destructive/30 text-destructive rounded-2xl text-sm"
          >
            {error}
          </motion.div>
        )}

        <motion.form
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1">Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground">
                <Mail size={17} />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                autoComplete="email"
                className="w-full bg-card border border-border rounded-2xl py-3.5 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all placeholder:text-muted-foreground/50 text-foreground"
                placeholder="kubrick@example.com"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between ml-1">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Password</label>
              <Link href="/forgot-password">
                <span className="text-xs text-primary font-semibold cursor-pointer">Forgot?</span>
              </Link>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground">
                <Lock size={17} />
              </div>
              <input
                type={showPass ? 'text' : 'password'}
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoComplete="current-password"
                className="w-full bg-card border border-border rounded-2xl py-3.5 pl-11 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all placeholder:text-muted-foreground/50 text-foreground"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPass(s => !s)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-muted-foreground"
              >
                {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={isLoading}
            whileTap={{ scale: 0.97 }}
            className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-2xl mt-2 flex items-center justify-center gap-2.5 shadow-xl shadow-primary/30 disabled:opacity-60 disabled:pointer-events-none text-[15px]"
          >
            {isLoading
              ? <Loader2 size={20} className="animate-spin" />
              : (<><span>Sign In</span><ArrowRight size={18} /></>)
            }
          </motion.button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-center text-sm text-muted-foreground"
        >
          New to CineVerse?{' '}
          <Link href="/signup">
            <span className="text-primary font-bold cursor-pointer">Create account</span>
          </Link>
        </motion.div>

        {/* Demo hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-center text-[11px] text-muted-foreground/50"
        >
          Demo: enter any email and password to continue
        </motion.p>
      </div>
    </PageTransition>
  )
}
