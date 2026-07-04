import { useLocation } from 'wouter'
import { Home, Search, Compass, Bell, User } from 'lucide-react'
import { Link } from 'wouter'
import { useAuth } from '../../contexts/AuthContext'
import { cn } from '../../lib/utils'

interface AppLayoutProps {
  children: React.ReactNode
}

const navItems = [
  { href: '/home', icon: Home, label: 'Home' },
  { href: '/search', icon: Search, label: 'Search' },
  { href: '/discover', icon: Compass, label: 'Discover' },
  { href: '/notifications', icon: Bell, label: 'Alerts' },
]

export default function AppLayout({ children }: AppLayoutProps) {
  const [location] = useLocation()
  const { user } = useAuth()

  return (
    <div className="app-container flex flex-col">
      <main className="flex-1 overflow-y-auto pb-20">
        {children}
      </main>

      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-card border-t border-border safe-bottom z-50">
        <div className="flex items-center justify-around px-2 pt-3 pb-4">
          {navItems.map(({ href, icon: Icon, label }) => {
            const isActive = location.startsWith(href)
            return (
              <Link key={href} href={href}>
                <button
                  data-testid={`nav-${label.toLowerCase()}`}
                  className={cn(
                    'flex flex-col items-center gap-1 px-4 py-1 rounded-xl transition-all',
                    isActive
                      ? 'text-primary'
                      : 'text-muted-foreground'
                  )}
                >
                  <Icon
                    size={22}
                    className={cn(
                      'transition-all',
                      isActive && 'scale-110'
                    )}
                    strokeWidth={isActive ? 2.5 : 1.8}
                  />
                  <span className="text-[10px] font-medium">{label}</span>
                </button>
              </Link>
            )
          })}

          <Link href={`/profile/${user?.id}`}>
            <button
              data-testid="nav-profile"
              className={cn(
                'flex flex-col items-center gap-1 px-4 py-1 rounded-xl transition-all',
                location.startsWith('/profile') || location.startsWith('/settings')
                  ? 'text-primary'
                  : 'text-muted-foreground'
              )}
            >
              <div className={cn(
                'w-[22px] h-[22px] rounded-full overflow-hidden border-2 transition-all',
                location.startsWith('/profile') || location.startsWith('/settings')
                  ? 'border-primary'
                  : 'border-muted-foreground'
              )}>
                {user?.avatar ? (
                  <img src={user.avatar} alt={user.displayName} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-primary flex items-center justify-center text-[8px] font-bold text-primary-foreground">
                    {user?.displayName?.[0] ?? 'U'}
                  </div>
                )}
              </div>
              <span className="text-[10px] font-medium">Profile</span>
            </button>
          </Link>
        </div>
      </nav>
    </div>
  )
}
