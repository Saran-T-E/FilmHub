import { useState } from 'react'
import { Link, useLocation } from 'wouter'
import { PageTransition } from '../components/shared/PageTransition'
import { Mail, ArrowRight, Loader2, ChevronLeft } from 'lucide-react'
import authService from '../services/auth.service'

export default function ForgotPasswordPage() {
  const [, setLocation] = useLocation()
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    try {
      await authService.forgotPassword({ email })
      setLocation(`/verify-otp?email=${encodeURIComponent(email)}`)
    } catch {
      setError('Could not send OTP. Please check your email.')
      setIsLoading(false)
    }
  }

  return (
    <PageTransition className="min-h-screen flex flex-col px-6 py-12 relative overflow-hidden bg-background">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute bottom-0 right-0 w-[60%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
      </div>

      <div className="z-10">
        <Link href="/login">
          <button className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors text-sm">
            <ChevronLeft size={18} />
            Back to login
          </button>
        </Link>
      </div>

      <div className="flex-1 flex flex-col justify-center z-10 w-full max-w-sm mx-auto">
        <div className="mb-10">
          <div className="w-14 h-14 rounded-2xl bg-primary/15 flex items-center justify-center mb-6">
            <Mail size={26} className="text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Forgot password?</h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            No worries. Enter your email and we'll send you a verification code.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-destructive/20 border border-destructive/50 text-destructive-foreground rounded-xl text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground ml-1">Email address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
                <Mail size={18} />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                data-testid="input-email"
                className="w-full bg-input border border-border rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            data-testid="button-send-otp"
            className="w-full bg-primary text-primary-foreground font-semibold py-3.5 rounded-xl mt-4 flex items-center justify-center gap-2 transition-transform hover:scale-[0.98] active:scale-95 disabled:opacity-70 disabled:pointer-events-none shadow-lg shadow-primary/25"
          >
            {isLoading ? <Loader2 size={20} className="animate-spin" /> : (
              <>
                <span>Send Code</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>
      </div>
    </PageTransition>
  )
}
