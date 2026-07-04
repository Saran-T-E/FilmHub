import { useState } from 'react'
import { useLocation } from 'wouter'
import { PageTransition } from '../components/shared/PageTransition'
import { Lock, Loader2, CheckCircle } from 'lucide-react'
import authService from '../services/auth.service'

export default function ResetPasswordPage() {
  const [location, setLocation] = useLocation()
  const params = new URLSearchParams(location.split('?')[1] || '')
  const email = params.get('email') || ''
  const otp = params.get('otp') || ''

  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (password !== confirm) { setError('Passwords do not match.'); return }
    if (password.length < 8) { setError('Password must be at least 8 characters.'); return }
    setIsLoading(true)
    setError('')
    try {
      await authService.resetPassword({ email, otp, newPassword: password })
      setSuccess(true)
      setTimeout(() => setLocation('/login'), 2000)
    } catch {
      setError('Failed to reset password. Please try again.')
      setIsLoading(false)
    }
  }

  if (success) {
    return (
      <PageTransition className="min-h-screen flex flex-col items-center justify-center px-6 bg-background">
        <div className="w-16 h-16 rounded-full bg-green-500/15 flex items-center justify-center mb-6">
          <CheckCircle size={32} className="text-green-500" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Password reset!</h2>
        <p className="text-muted-foreground text-sm text-center">
          Redirecting you to login...
        </p>
      </PageTransition>
    )
  }

  return (
    <PageTransition className="min-h-screen flex flex-col px-6 py-12 relative overflow-hidden bg-background">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute bottom-0 left-0 w-[60%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
      </div>

      <div className="flex-1 flex flex-col justify-center z-10 w-full max-w-sm mx-auto">
        <div className="mb-10">
          <div className="w-14 h-14 rounded-2xl bg-primary/15 flex items-center justify-center mb-6">
            <Lock size={26} className="text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">New password</h1>
          <p className="text-sm text-muted-foreground">Must be at least 8 characters.</p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-destructive/20 border border-destructive/50 text-destructive-foreground rounded-xl text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground ml-1">New password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
                <Lock size={18} />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                data-testid="input-password"
                className="w-full bg-input border border-border rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground ml-1">Confirm password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
                <Lock size={18} />
              </div>
              <input
                type="password"
                required
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                data-testid="input-confirm-password"
                className="w-full bg-input border border-border rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            data-testid="button-reset"
            className="w-full bg-primary text-primary-foreground font-semibold py-3.5 rounded-xl mt-4 flex items-center justify-center gap-2 transition-transform hover:scale-[0.98] active:scale-95 disabled:opacity-70 disabled:pointer-events-none shadow-lg shadow-primary/25"
          >
            {isLoading ? <Loader2 size={20} className="animate-spin" /> : 'Reset Password'}
          </button>
        </form>
      </div>
    </PageTransition>
  )
}
