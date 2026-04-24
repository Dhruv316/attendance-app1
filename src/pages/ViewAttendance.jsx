import { useState } from 'react'
import { STUDENTS, SUBJECTS } from '../data/index'

export default function ViewAttendance({ records }) {
  const [selected, setSelected] = useState('')

  const studentRecords = records.filter(r => r.name === selected)
  const grouped = {}
  SUBJECTS.forEach(s => {
    const recs    = studentRecords.filter(r => r.subject === s)
    const present = recs.filter(r => r.status === 'Present').length
    const absent  = recs.filter(r => r.status === 'Absent').length
    const total   = present + absent
    grouped[s] = { present, absent, total, pct: total ? Math.round((present / total) * 100) : null }
  })

  const filled       = Object.values(grouped).filter(g => g.total > 0)
  const overall      = filled.length ? Math.round(filled.reduce((a, g) => a + g.pct, 0) / filled.length) : null
  const totalClasses = filled.reduce((a, g) => a + g.total, 0)
  const totalPresent = filled.reduce((a, g) => a + g.present, 0)
  const overallColor = overall == null ? 'var(--text2)' : overall >= 75 ? 'var(--green)' : overall >= 60 ? 'var(--amber)' : 'var(--red)'
  const chipClass    = p => p >= 75 ? 'chip-green' : p >= 60 ? 'chip-amber' : 'chip-red'

  return (
    <div className="anim-fadeup">
      <div style={{ marginBottom: '1.75rem' }}>
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '1.6rem', color: 'var(--text)', marginBottom: '0.3rem' }}>
          View Attendance
        </h2>
        <p style={{ color: 'var(--text2)', fontSize: '0.9rem' }}>Subject-wise attendance breakdown per student</p>
      </div>

      {/* Selector + student card side by side */}
      <div style={{ display: 'grid', gridTemplateColumns: selected ? '300px 1fr' : '1fr', gap: '1.5rem', marginBottom: '1.5rem', alignItems: 'start' }}>
        <div>
          <label className="field-label">Select Student</label>
          <select className="field" value={selected} onChange={e => setSelected(e.target.value)}>
            <option value="">Choose a student…</option>
            {STUDENTS.map(s => <option key={s.roll} value={s.name}>{s.roll}. {s.name}</option>)}
          </select>
        </div>

        {selected && overall !== null && (
          <div style={{
            background: 'var(--surface)', border: `1px solid ${overallColor}30`,
            borderRadius: 16, padding: '1.25rem 1.75rem',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{
                width: 48, height: 48, borderRadius: 14, flexShrink: 0,
                background: 'linear-gradient(135deg,#1D4ED8,#4F8EF7)', color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '1rem',
              }}>{STUDENTS.find(s => s.name === selected)?.roll}</div>
              <div>
                <p style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text)', fontFamily: "'Syne',sans-serif" }}>{selected}</p>
                <p style={{ fontSize: '0.78rem', color: 'var(--text3)', marginTop: 3, fontFamily: 'monospace' }}>
                  {totalPresent} present · {totalClasses} total classes
                </p>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontFamily: "'Syne',sans-serif", fontSize: '2.2rem', fontWeight: 800, color: overallColor, lineHeight: 1 }}>{overall}%</p>
              <p style={{ fontSize: '0.72rem', color: 'var(--text3)', marginTop: 3 }}>Overall</p>
            </div>
          </div>
        )}
      </div>

      {selected ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Full width table */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: 20, overflow: 'hidden' }}>
            <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
              <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)' }}>Subject-wise Breakdown</p>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table className="att-table">
                <thead><tr>
                  <th>Subject</th><th>Present</th><th>Absent</th><th>Total</th><th style={{ minWidth: 180 }}>Attendance %</th>
                </tr></thead>
                <tbody>
                  {SUBJECTS.map(s => {
                    const g = grouped[s]
                    return (
                      <tr key={s}>
                        <td style={{ fontWeight: 600 }}>{s}</td>
                        <td><span className="chip chip-green">{g.present}</span></td>
                        <td><span className="chip chip-red">{g.absent}</span></td>
                        <td><span style={{ fontFamily: 'monospace', fontSize: '0.82rem', color: 'var(--text3)' }}>{g.total}</span></td>
                        <td>
                          {g.pct === null ? (
                            <span style={{ color: 'var(--text3)', fontSize: '0.82rem' }}>—</span>
                          ) : (
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                              <div style={{ flex: 1, height: 6, borderRadius: 99, background: 'var(--surface2)', overflow: 'hidden' }}>
                                <div style={{
                                  height: '100%', width: `${g.pct}%`, borderRadius: 99,
                                  background: g.pct >= 75 ? 'var(--green)' : g.pct >= 60 ? 'var(--amber)' : 'var(--red)',
                                  transition: 'width 0.6s ease',
                                }} />
                              </div>
                              <span className={`chip ${chipClass(g.pct)}`}>{g.pct}%</span>
                            </div>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Status banner */}
          {overall !== null && (
            <div style={{
              borderRadius: 14, padding: '1rem 1.5rem',
              display: 'flex', alignItems: 'center', gap: 12,
              background: `${overallColor}12`, border: `1px solid ${overallColor}30`,
              fontSize: '0.9rem', fontWeight: 600, color: overallColor,
            }}>
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01" strokeLinecap="round"/>
              </svg>
              {overall >= 75 ? `Attendance is healthy at ${overall}%. Keep it consistent.`
                : overall >= 60 ? `Attendance is borderline at ${overall}%. Improvement needed urgently.`
                : `Critical — only ${overall}% attendance. Immediate intervention required.`}
            </div>
          )}
        </div>
      ) : (
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border2)',
          borderRadius: 20, padding: '5rem 2rem', textAlign: 'center',
        }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: 'var(--surface2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
            <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" style={{ color: 'var(--text3)' }}>
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <p style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text2)' }}>No student selected</p>
          <p style={{ fontSize: '0.85rem', color: 'var(--text3)', marginTop: 6 }}>Use the dropdown above to pick a student and view their full attendance record</p>
        </div>
      )}
    </div>
  )
}
