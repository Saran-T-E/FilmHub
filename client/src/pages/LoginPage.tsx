import { useState, useEffect } from 'react'
import { Link } from 'wouter'
import { PageTransition } from '../components/shared/PageTransition'
import { useAuth } from '../contexts/AuthContext'
import { Mail, Lock, ArrowRight, Loader2 } from 'lucide-react'

export default function LoginPage() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    try {
      await login(email, password)
      // Wouter Redirect handles nav
    } catch (err) {
      setError('Invalid email or password')
      setIsLoading(false)
    }
  }

  return (
    <PageTransition className="min-h-screen flex flex-col px-6 py-12 relative overflow-hidden bg-background">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[50%] bg-primary/20 blur-[120px] rounded-full" />
      </div>
      
      <div className="flex-1 flex flex-col justify-center z-10 w-full max-w-sm mx-auto">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-display font-bold text-primary mb-2 tracking-tight">CineVerse</h1>
          <p className="text-muted-foreground">Your social film diary.</p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-destructive/20 border border-destructive/50 text-destructive-foreground rounded-lg text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground ml-1">Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
                <Mail size={18} />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-input border border-border rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="kubrick@example.com"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between ml-1">
              <label className="text-sm font-medium text-foreground">Password</label>
              <Link href="/forgot-password">
                <span className="text-xs text-primary font-medium cursor-pointer">Forgot?</span>
              </Link>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
                <Lock size={18} />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-input border border-border rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-primary-foreground font-semibold py-3.5 rounded-xl mt-6 flex items-center justify-center gap-2 transition-transform hover:scale-[0.98] active:scale-95 disabled:opacity-70 disabled:pointer-events-none shadow-lg shadow-primary/25"
          >
            {isLoading ? <Loader2 size={20} className="animate-spin" /> : (
              <>
                <span>Sign In</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          Don't have an account?{' '}
          <Link href="/signup">
            <span className="text-primary font-semibold cursor-pointer">Create one</span>
          </Link>
        </div>
      </div>
    </PageTransition>
  )
}
