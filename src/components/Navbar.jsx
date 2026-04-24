export default function Navbar({ onLogout }) {
  return (
    <nav style={{
      height: 64,
      background: 'rgba(17,24,39,0.95)',
      borderBottom: '1px solid var(--border2)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 1.75rem',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backdropFilter: 'blur(20px)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 38, height: 38, borderRadius: 12, flexShrink: 0,
          background: 'linear-gradient(135deg, #1D4ED8 0%, #4F8EF7 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 16px rgba(37,99,235,0.35)',
        }}>
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
            <path d="M12 3L1 9l11 6 11-6-11-6z" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M1 17l11 6 11-6M1 13l11 6 11-6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div>
          <p style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '1.05rem', color: 'var(--text)', lineHeight: 1.1 }}>
            Attendance <span style={{ color: 'var(--blue)' }}>OS</span>
          </p>
          <p style={{ fontSize: '0.68rem', color: 'var(--text3)', fontFamily: 'monospace', marginTop: 1 }}>
            v2.0 · Academic Suite
          </p>
        </div>
      </div>

      <button
        onClick={onLogout}
        style={{
          display: 'flex', alignItems: 'center', gap: 7,
          padding: '0.45rem 1rem',
          background: 'transparent',
          border: '1px solid rgba(248,113,113,0.35)',
          borderRadius: 10,
          color: 'var(--red)',
          fontSize: '0.82rem',
          fontWeight: 600,
          fontFamily: "'Plus Jakarta Sans',sans-serif",
          cursor: 'pointer',
          transition: 'all 0.15s',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(248,113,113,0.1)'; e.currentTarget.style.borderColor = 'var(--red)' }}
        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(248,113,113,0.35)' }}
      >
        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Logout
      </button>
    </nav>
  )
}
