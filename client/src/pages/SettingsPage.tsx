import { useLocation } from 'wouter'
import { motion } from 'framer-motion'
import { PageTransition } from '../components/shared/PageTransition'
import { User, Moon, Sun, Globe, LogOut, ChevronRight, Bell, Shield, Info, Trash2 } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'
import { Link } from 'wouter'
import { cn } from '../lib/utils'

interface SettingsRowProps {
  icon: React.ReactNode
  label: string
  value?: string
  href?: string
  onClick?: () => void
  danger?: boolean
  rightEl?: React.ReactNode
}

function SettingsRow({ icon, label, value, href, onClick, danger, rightEl }: SettingsRowProps) {
  const content = (
    <div className={cn(
      'flex items-center gap-3 py-3.5 px-4',
      danger && 'text-destructive'
    )}>
      <div className={cn(
        'w-9 h-9 rounded-xl flex items-center justify-center shrink-0',
        danger ? 'bg-destructive/10' : 'bg-secondary'
      )}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className={cn('text-sm font-medium', danger ? 'text-destructive' : 'text-foreground')}>{label}</p>
        {value && <p className="text-xs text-muted-foreground mt-0.5">{value}</p>}
      </div>
      {rightEl ?? <ChevronRight size={16} className="text-muted-foreground shrink-0" />}
    </div>
  )

  if (href) return <Link href={href}><div className="cursor-pointer active:bg-muted/50 transition-colors">{content}</div></Link>
  if (onClick) return <button onClick={onClick} className="w-full text-left active:bg-muted/50 transition-colors">{content}</button>
  return content
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 mb-2">{title}</p>
      <div className="bg-card border border-border rounded-2xl overflow-hidden divide-y divide-border">
        {children}
      </div>
    </div>
  )
}

export default function SettingsPage() {
  const [, setLocation] = useLocation()
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()

  const handleLogout = async () => {
    await logout()
    setLocation('/login')
  }

  return (
    <PageTransition className="bg-background min-h-screen">
      <div className="px-4 pt-12 pb-4">
        <h1 className="text-2xl font-bold text-foreground mb-6">Settings</h1>

        {/* Profile card */}
        <Link href="/edit-profile">
          <motion.div
            whileTap={{ scale: 0.98 }}
            className="bg-card border border-border rounded-2xl p-4 flex items-center gap-3 mb-6 active:bg-muted/30 transition-colors"
          >
            <div className="w-14 h-14 rounded-full overflow-hidden bg-muted border border-border shrink-0">
              {user?.avatar
                ? <img src={user.avatar} alt={user.displayName} className="w-full h-full object-cover" />
                : <div className="w-full h-full flex items-center justify-center bg-primary text-primary-foreground font-bold text-lg">
                    {(user?.displayName?.[0] ?? 'U').toUpperCase()}
                  </div>
              }
            </div>
            <div className="flex-1">
              <p className="font-semibold text-foreground">{user?.displayName ?? 'Your Name'}</p>
              <p className="text-sm text-muted-foreground">{user?.email ?? 'your@email.com'}</p>
            </div>
            <ChevronRight size={18} className="text-muted-foreground" />
          </motion.div>
        </Link>

        <Section title="Account">
          <SettingsRow icon={<User size={18} className="text-primary" />} label="Edit Profile" href="/edit-profile" />
          <SettingsRow icon={<Bell size={18} className="text-blue-400" />} label="Notifications" value="All enabled" href="/notifications" />
          <SettingsRow icon={<Shield size={18} className="text-green-400" />} label="Privacy" value="Profile visible to all" />
        </Section>

        <Section title="Preferences">
          <SettingsRow
            icon={theme === 'dark' ? <Moon size={18} className="text-indigo-400" /> : <Sun size={18} className="text-yellow-400" />}
            label="Appearance"
            value={theme === 'dark' ? 'Dark mode' : 'Light mode'}
            onClick={toggleTheme}
            rightEl={
              <div className={cn(
                'w-12 h-6 rounded-full transition-colors relative',
                theme === 'dark' ? 'bg-primary' : 'bg-muted border border-border'
              )}>
                <motion.div
                  className="w-5 h-5 rounded-full bg-white shadow absolute top-0.5"
                  animate={{ left: theme === 'dark' ? '26px' : '2px' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              </div>
            }
          />
          <SettingsRow icon={<Globe size={18} className="text-teal-400" />} label="Language" value="English" />
        </Section>

        <Section title="About">
          <SettingsRow icon={<Info size={18} className="text-muted-foreground" />} label="Version" value="1.0.0 (build 1)" rightEl={null} />
        </Section>

        <Section title="Danger Zone">
          <SettingsRow
            icon={<Trash2 size={18} className="text-destructive" />}
            label="Delete Account"
            danger
          />
          <SettingsRow
            icon={<LogOut size={18} className="text-destructive" />}
            label="Sign Out"
            onClick={handleLogout}
            danger
            rightEl={null}
          />
        </Section>
      </div>
    </PageTransition>
  )
}
