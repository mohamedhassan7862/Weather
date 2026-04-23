import { useState } from 'react'
import { Search, ArrowRight, LocateFixed } from 'lucide-react'

export default function SearchBar({ onSearch, onLocate, isLoading }) {
  const [input, setInput] = useState('')

  const handleKey = (e) => {
    if (e.key === 'Enter' && input.trim()) onSearch(input)
  }

  return (
    <div className="relative flex items-center gap-3">
      <div className="relative flex-1 glass-panel rounded-full overflow-hidden transition-all focus-within:ring-2 focus-within:ring-white/30">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface/60">
          <Search size={18} />
        </div>
        <input
          className="w-full bg-transparent border-none py-3.5 pl-11 pr-12 text-on-surface placeholder:text-on-surface/50 focus:outline-none font-body text-sm"
          placeholder="Search city..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          disabled={isLoading}
        />
        {input && (
          <button
            onClick={() => onSearch(input)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface/60 hover:text-on-surface transition-colors"
          >
            <ArrowRight size={18} />
          </button>
        )}
      </div>
      <button
        onClick={onLocate}
        className="glass-panel p-3.5 rounded-full hover:bg-white/30 transition-all active:scale-95"
        title="Use my location"
        disabled={isLoading}
      >
        <LocateFixed size={20} className="text-on-surface" />
      </button>
    </div>
  )
}
