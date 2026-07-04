import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PageTransition } from '../components/shared/PageTransition'
import { MovieCard } from '../components/shared/MovieCard'
import { mockMovies } from '../lib/mockData'
import type { Movie } from '../models'
import { Search, X, Clock, TrendingUp, Loader2 } from 'lucide-react'
import { cn } from '../lib/utils'

const RECENT_SEARCHES_KEY = 'cineverse_recent_searches'
const TRENDING_TERMS = ['Christopher Nolan', 'Sci-Fi 2024', 'A24 Films', 'Martin Scorsese', 'Anime', 'Horror']

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const [isSearching, setIsSearching] = useState(false)
  const [results, setResults] = useState<Movie[]>([])
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem(RECENT_SEARCHES_KEY) || '[]') } catch { return [] }
  })
  const inputRef = useRef<HTMLInputElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!query.trim()) { setResults([]); setIsSearching(false); return }
    setIsSearching(true)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      const q = query.toLowerCase()
      const filtered = mockMovies.filter(m =>
        m.title.toLowerCase().includes(q) ||
        m.genres.some(g => g.name.toLowerCase().includes(q)) ||
        (m.director?.toLowerCase().includes(q))
      )
      setResults(filtered)
      setIsSearching(false)
    }, 400)
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current) }
  }, [query])

  const saveSearch = (term: string) => {
    if (!term.trim()) return
    const updated = [term, ...recentSearches.filter(s => s !== term)].slice(0, 8)
    setRecentSearches(updated)
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated))
  }

  const removeRecent = (term: string) => {
    const updated = recentSearches.filter(s => s !== term)
    setRecentSearches(updated)
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated))
  }

  const selectTerm = (term: string) => {
    setQuery(term)
    saveSearch(term)
    inputRef.current?.focus()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) saveSearch(query.trim())
  }

  const showEmpty = !query && !isFocused && results.length === 0
  const showSuggestions = (isFocused || !!query) && results.length === 0 && !isSearching

  return (
    <PageTransition className="bg-background min-h-screen">
      <div className="px-4 pt-12 pb-4">
        <h1 className="text-2xl font-bold text-foreground mb-4">Search</h1>
        <form onSubmit={handleSubmit}>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted-foreground">
              <Search size={18} />
            </div>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 100)}
              data-testid="input-search"
              className="w-full bg-card border border-border rounded-2xl py-3 pl-11 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
              placeholder="Movies, directors, genres..."
            />
            <AnimatePresence>
              {query && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-muted-foreground"
                >
                  <X size={16} />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </form>
      </div>

      {/* Search Results */}
      <AnimatePresence mode="wait">
        {isSearching && (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="flex justify-center py-12">
            <Loader2 size={24} className="animate-spin text-primary" />
          </motion.div>
        )}

        {!isSearching && query && results.length > 0 && (
          <motion.div key="results" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            className="px-4 pb-6">
            <p className="text-xs text-muted-foreground mb-4">
              {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
            </p>
            <div className="space-y-2">
              {results.map((movie, i) => (
                <motion.div key={movie.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => saveSearch(query)}
                >
                  <MovieCard movie={movie} variant="wide" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {!isSearching && query && results.length === 0 && (
          <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex flex-col items-center py-16 px-8 text-center">
            <Search size={40} className="text-muted-foreground/40 mb-4" />
            <h3 className="font-semibold text-foreground mb-1">No results found</h3>
            <p className="text-sm text-muted-foreground">Try a different title, director, or genre.</p>
          </motion.div>
        )}

        {showSuggestions && (
          <motion.div key="suggestions" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="px-4 space-y-6 pb-6">
            {recentSearches.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  Recent
                </h3>
                <div className="space-y-1">
                  {recentSearches.map(term => (
                    <div key={term} className="flex items-center justify-between py-2">
                      <button onClick={() => selectTerm(term)} className="flex items-center gap-3 text-sm text-foreground flex-1 text-left">
                        <Clock size={15} className="text-muted-foreground shrink-0" />
                        {term}
                      </button>
                      <button onClick={() => removeRecent(term)} className="text-muted-foreground p-1">
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Trending Searches
              </h3>
              <div className="flex flex-wrap gap-2">
                {TRENDING_TERMS.map(term => (
                  <button
                    key={term}
                    onClick={() => selectTerm(term)}
                    className="flex items-center gap-1.5 bg-card border border-border rounded-full px-3 py-1.5 text-sm text-foreground"
                  >
                    <TrendingUp size={12} className="text-primary" />
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {!query && !isFocused && (
          <motion.div key="browse" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="px-4 pb-6">
            <h3 className="text-base font-semibold text-foreground mb-4">Browse All</h3>
            <div className="grid grid-cols-2 gap-3">
              {mockMovies.map((movie, i) => (
                <motion.div key={movie.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <MovieCard movie={movie} variant="wide" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  )
}
