import { useState, useRef } from 'react'
import { Link, useLocation } from 'wouter'
import { PageTransition } from '../components/shared/PageTransition'
import { ShieldCheck, Loader2, ChevronLeft } from 'lucide-react'
import authService from '../services/auth.service'
import { cn } from '../lib/utils'

export default function OtpVerificationPage() {
  const [location, setLocation] = useLocation()
  const params = new URLSearchParams(location.split('?')[1] || '')
  const email = params.get('email') || ''

  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const inputs = useRef<(HTMLInputElement | null)[]>([])

  const handleChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return
    const next = [...otp]
    next[index] = value
    setOtp(next)
    if (value && index < 5) inputs.current[index + 1]?.focus()
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus()
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const code = otp.join('')
    if (code.length < 6) { setError('Please enter all 6 digits.'); return }
    setIsLoading(true)
    setError('')
    try {
      await authService.verifyOtp({ email, otp: code })
      setLocation(`/reset-password?email=${encodeURIComponent(email)}&otp=${code}`)
    } catch {
      setError('Invalid or expired code. Please try again.')
      setIsLoading(false)
    }
  }

  return (
    <PageTransition className="min-h-screen flex flex-col px-6 py-12 relative overflow-hidden bg-background">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[10%] left-[-20%] w-[70%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
      </div>

      <div className="z-10">
        <Link href="/forgot-password">
          <button className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors text-sm">
            <ChevronLeft size={18} />
            Back
          </button>
        </Link>
      </div>

      <div className="flex-1 flex flex-col justify-center z-10 w-full max-w-sm mx-auto">
        <div className="mb-10">
          <div className="w-14 h-14 rounded-2xl bg-primary/15 flex items-center justify-center mb-6">
            <ShieldCheck size={26} className="text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Check your email</h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            We sent a 6-digit code to{' '}
            <span className="text-foreground font-medium">{email || 'your email'}</span>.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-destructive/20 border border-destructive/50 text-destructive-foreground rounded-xl text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex gap-2 justify-between">
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={(el) => { inputs.current[i] = el }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                data-testid={`input-otp-${i}`}
                className={cn(
                  'w-12 h-14 text-center text-xl font-bold rounded-xl border bg-input focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all',
                  digit ? 'border-primary text-primary' : 'border-border text-foreground'
                )}
              />
            ))}
          </div>

          <button
            type="submit"
            disabled={isLoading || otp.join('').length < 6}
            data-testid="button-verify"
            className="w-full bg-primary text-primary-foreground font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-transform hover:scale-[0.98] active:scale-95 disabled:opacity-70 disabled:pointer-events-none shadow-lg shadow-primary/25"
          >
            {isLoading ? <Loader2 size={20} className="animate-spin" /> : 'Verify Code'}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Didn't receive it?{' '}
          <button
            onClick={() => email && authService.forgotPassword({ email })}
            className="text-primary font-semibold"
          >
            Resend
          </button>
        </p>
      </div>
    </PageTransition>
  )
}
