import { useState } from 'react'

export default function Login({ onLogin }) {
  const [email,   setEmail]   = useState('')
  const [pass,    setPass]    = useState('')
  const [err,     setErr]     = useState('')
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const submit = () => {
    setErr('')
    if (email === 'teacher@college.com' && pass === '123456') {
      setLoading(true)
      setTimeout(() => onLogin(), 900)
    } else {
      setErr('Invalid credentials. Try teacher@college.com / 123456')
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
      style={{ background: 'var(--bg)' }}
    >
      {/* Background blobs */}
      <div className="bg-glow" />
      <div style={{
        position:'absolute', width:700, height:700, borderRadius:'50%',
        background:'radial-gradient(circle, rgba(37,99,235,0.06) 0%, transparent 65%)',
        top:'50%', left:'50%', transform:'translate(-50%,-50%)', pointerEvents:'none'
      }}/>

      <div className="relative z-10 w-full max-w-[420px] anim-fadeup">
        {/* Logo mark */}
        <div className="flex justify-center mb-8">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center anim-glow"
            style={{ background: 'linear-gradient(135deg, #1D4ED8 0%, #4F8EF7 100%)', boxShadow: '0 20px 60px rgba(37,99,235,0.3)' }}
          >
            <svg width="30" height="30" fill="none" viewBox="0 0 24 24">
              <path d="M12 3L1 9l11 6 11-6-11-6z" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M1 17l11 6 11-6M1 13l11 6 11-6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        <div className="glass p-8" style={{ boxShadow: '0 32px 80px rgba(0,0,0,0.4)' }}>
          <h1
            className="font-display text-3xl font-bold mb-1 text-center"
            style={{ color: 'var(--text)' }}
          >
            Attendance OS
          </h1>
          <p className="text-sm text-center mb-8" style={{ color: 'var(--text2)' }}>
            Sign in to your faculty dashboard
          </p>

          {err && (
            <div
              className="flex items-center gap-2 px-4 py-3 rounded-xl mb-5 text-sm font-medium anim-slide"
              style={{ background: 'var(--red-dim)', color: 'var(--red)', border: '1px solid rgba(248,113,113,0.2)' }}
            >
              <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01" strokeLinecap="round"/>
              </svg>
              {err}
            </div>
          )}

          <div className="mb-4">
            <label className="field-label">Email Address</label>
            <input
              className="field"
              type="email"
              placeholder="teacher@college.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && submit()}
              autoComplete="email"
            />
          </div>

          <div className="mb-7">
            <label className="field-label">Password</label>
            <div className="relative">
              <input
                className="field pr-11"
                type={showPass ? 'text' : 'password'}
                placeholder="••••••••"
                value={pass}
                onChange={e => setPass(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && submit()}
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPass(s => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--text3)', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                {showPass
                  ? <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" strokeLinecap="round"/><line x1="1" y1="1" x2="23" y2="23" strokeLinecap="round"/></svg>
                  : <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                }
              </button>
            </div>
          </div>

          <button
            className="btn btn-primary w-full py-3.5 text-sm"
            onClick={submit}
            disabled={loading}
          >
            {loading ? <><div className="spinner" />Authenticating…</> : 'Sign In →'}
          </button>

          <div
            className="mt-5 p-3 rounded-xl text-center"
            style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}
          >
            <p className="text-xs font-mono" style={{ color: 'var(--text3)' }}>
              teacher@college.com&nbsp;&nbsp;/&nbsp;&nbsp;123456
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
