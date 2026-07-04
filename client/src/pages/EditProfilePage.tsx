import { useState } from 'react'
import { useLocation } from 'wouter'
import { motion } from 'framer-motion'
import { PageTransition } from '../components/shared/PageTransition'
import { ChevronLeft, Camera, Loader2, Check } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { cn } from '../lib/utils'

export default function EditProfilePage() {
  const [, setLocation] = useLocation()
  const { user, setUser } = useAuth()

  const [displayName, setDisplayName] = useState(user?.displayName ?? '')
  const [bio, setBio] = useState('')
  const [avatar, setAvatar] = useState(user?.avatar ?? '')
  const [isSaving, setIsSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise(r => setTimeout(r, 800))
    if (user) {
      setUser({ ...user, displayName, avatar })
    }
    setIsSaving(false)
    setSaved(true)
    setTimeout(() => { setSaved(false); setLocation('/settings') }, 1200)
  }

  return (
    <PageTransition className="bg-background min-h-screen pb-8">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-12 pb-4 border-b border-border">
        <button onClick={() => setLocation('/settings')} className="text-muted-foreground p-1 -ml-1">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-base font-semibold text-foreground">Edit Profile</h2>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleSave}
          disabled={isSaving || saved}
          data-testid="button-save-profile"
          className={cn(
            'text-sm font-semibold px-3 py-1.5 rounded-full transition-all',
            saved ? 'text-green-500' : 'text-primary'
          )}
        >
          {isSaving ? <Loader2 size={16} className="animate-spin" /> : saved ? <Check size={16} /> : 'Save'}
        </motion.button>
      </div>

      {/* Cover image */}
      <div className="relative h-36 bg-card overflow-hidden">
        <div className="w-full h-full bg-gradient-to-br from-primary/30 to-primary/5" />
        <button className="absolute inset-0 flex items-center justify-center bg-black/30">
          <div className="flex flex-col items-center gap-1.5 text-white">
            <Camera size={24} />
            <span className="text-xs font-medium">Change cover</span>
          </div>
        </button>
      </div>

      {/* Avatar */}
      <div className="px-4 -mt-9 mb-6 relative z-10">
        <div className="relative w-20">
          <div className="w-20 h-20 rounded-full border-4 border-background bg-muted overflow-hidden shadow-lg">
            {avatar
              ? <img src={avatar} alt={displayName} className="w-full h-full object-cover" />
              : <div className="w-full h-full flex items-center justify-center bg-primary text-primary-foreground text-2xl font-bold">
                  {displayName?.[0]?.toUpperCase() ?? 'U'}
                </div>
            }
          </div>
          <button className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-primary border-2 border-background flex items-center justify-center shadow-md">
            <Camera size={12} className="text-primary-foreground" />
          </button>
        </div>
      </div>

      {/* Form */}
      <div className="px-4 space-y-5">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Display Name</label>
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            data-testid="input-display-name"
            className="w-full bg-card border border-border rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
            placeholder="Your name"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Bio</label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={3}
            data-testid="input-bio"
            className="w-full bg-card border border-border rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all resize-none"
            placeholder="Tell people a little about yourself..."
          />
          <p className="text-xs text-muted-foreground text-right">{bio.length}/150</p>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Avatar URL</label>
          <input
            type="url"
            value={avatar}
            onChange={(e) => setAvatar(e.target.value)}
            data-testid="input-avatar"
            className="w-full bg-card border border-border rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
            placeholder="https://example.com/photo.jpg"
          />
          <p className="text-xs text-muted-foreground">Enter a URL to your profile photo</p>
        </div>
      </div>
    </PageTransition>
  )
}
