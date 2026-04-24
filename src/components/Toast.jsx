export default function Toast({ toasts }) {
  if (!toasts.length) return null
  const icons = { success: '✓', error: '✕', info: 'ℹ' }
  const colors = {
    success: 'border-l-[var(--green)] text-[var(--green)]',
    error:   'border-l-[var(--red)]   text-[var(--red)]',
    info:    'border-l-[var(--blue)]  text-[var(--blue)]',
  }
  return (
    <div className="fixed top-20 right-5 z-[9999] flex flex-col gap-2.5 pointer-events-none">
      {toasts.map(t => (
        <div key={t.id}
          className={`anim-toast pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl border-l-4 text-sm font-semibold min-w-[260px] max-w-xs shadow-2xl ${colors[t.type]}`}
          style={{ background: 'var(--surface)', border: '1px solid var(--border2)', borderLeftWidth: 4 }}
        >
          <span className="text-base">{icons[t.type]}</span>
          <span style={{ color: 'var(--text)' }}>{t.msg}</span>
        </div>
      ))}
    </div>
  )
}
