import { useState } from 'react'
import { Link, useLocation } from 'wouter'
import { motion } from 'framer-motion'
import { PageTransition } from '../components/shared/PageTransition'
import { Mail, Lock, User, AtSign, ArrowRight, Loader2, Eye, EyeOff, ChevronLeft } from 'lucide-react'
import authService from '../services/auth.service'
import { useAuth } from '../contexts/AuthContext'

export default function SignUpPage() {
  const [, setLocation] = useLocation()
  const { setUser } = useAuth()
  const [formData, setFormData] = useState({ email: '', username: '', displayName: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    try {
      const authUser = await authService.signUp(formData)
      localStorage.setItem('cineverse_token', authUser.token)
      localStorage.setItem('cineverse_user', JSON.stringify(authUser))
      setUser(authUser)
      setLocation('/home')
    } catch {
      setError('Registration failed. Please try again.')
      setIsLoading(false)
    }
  }

  const fields = [
    { name: 'email', label: 'Email', type: 'email', icon: Mail, placeholder: 'you@example.com' },
    { name: 'username', label: 'Username', type: 'text', icon: AtSign, placeholder: 'cinephile99' },
    { name: 'displayName', label: 'Display Name', type: 'text', icon: User, placeholder: 'Alex Rivers' },
  ]

  return (
    <PageTransition className="min-h-screen flex flex-col relative overflow-hidden bg-background">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[70%] h-[50%] bg-primary/12 blur-[100px] rounded-full" />
      </div>

      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-12 pb-2 z-10">
        <Link href="/login">
          <motion.button whileTap={{ scale: 0.9 }} className="w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center text-foreground">
            <ChevronLeft size={20} />
          </motion.button>
        </Link>
      </div>

      <div className="flex-1 px-6 pt-4 pb-10 z-10">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-7">
          <h1 className="text-3xl font-black text-foreground tracking-tight mb-1">
            Join <span className="text-primary">CineVerse</span>
          </h1>
          <p className="text-sm text-muted-foreground">Start your film diary today.</p>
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
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          {fields.map(({ name, label, type, icon: Icon, placeholder }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="space-y-1.5"
            >
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1">{label}</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground">
                  <Icon size={16} />
                </div>
                <input
                  type={type}
                  name={name}
                  required
                  value={formData[name as keyof typeof formData]}
                  onChange={handleChange}
                  className="w-full bg-card border border-border rounded-2xl py-3.5 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all placeholder:text-muted-foreground/50 text-foreground"
                  placeholder={placeholder}
                />
              </div>
            </motion.div>
          ))}

          {/* Password field */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 }}
            className="space-y-1.5"
          >
            <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground">
                <Lock size={16} />
              </div>
              <input
                type={showPass ? 'text' : 'password'}
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                className="w-full bg-card border border-border rounded-2xl py-3.5 pl-11 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all placeholder:text-muted-foreground/50 text-foreground"
                placeholder="min. 8 characters"
              />
              <button type="button" onClick={() => setShowPass(s => !s)} className="absolute inset-y-0 right-0 pr-4 flex items-center text-muted-foreground">
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </motion.div>

          <motion.button
            type="submit"
            disabled={isLoading}
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-2xl mt-2 flex items-center justify-center gap-2.5 shadow-xl shadow-primary/30 disabled:opacity-60 disabled:pointer-events-none text-[15px]"
          >
            {isLoading
              ? <Loader2 size={20} className="animate-spin" />
              : (<><span>Create Account</span><ArrowRight size={18} /></>)
            }
          </motion.button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-center text-sm text-muted-foreground"
        >
          Already a member?{' '}
          <Link href="/login">
            <span className="text-primary font-bold cursor-pointer">Sign in</span>
          </Link>
        </motion.div>
      </div>
    </PageTransition>
  )
}
