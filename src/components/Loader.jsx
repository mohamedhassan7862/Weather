export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div
        className="w-12 h-12 rounded-full border-4 border-white/30 border-t-white"
        style={{ animation: 'spin 0.8s linear infinite' }}
      />
      <p className="font-body text-sm text-on-surface/60 animate-pulse">Fetching weather...</p>
    </div>
  )
}
