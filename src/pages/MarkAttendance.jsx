import { useState } from 'react'
import { STUDENTS, SUBJECTS } from '../data/index'

export default function MarkAttendance({ records, setRecords, addToast }) {
  const [roll,    setRoll]    = useState('')
  const [student, setStudent] = useState(null)
  const [rollErr, setRollErr] = useState('')
  const [subject, setSubject] = useState('')
  const [date,    setDate]    = useState(new Date().toISOString().split('T')[0])
  const [status,  setStatus]  = useState('')

  const fetchStudent = () => {
    setRollErr(''); setStudent(null)
    const r = parseInt(roll)
    if (isNaN(r)) { setRollErr('Enter a valid roll number.'); return }
    const s = STUDENTS.find(s => s.roll === r)
    if (!s) { setRollErr(`No student found with roll number ${r}.`); return }
    setStudent(s)
  }

  const save = () => {
    if (!student || !subject || !date || !status) {
      addToast('Please fill all fields and set a status.', 'error'); return
    }
    const dup = records.find(r => r.roll === student.roll && r.subject === subject && r.date === date)
    if (dup) { addToast('Already marked for this student, subject & date.', 'error'); return }
    setRecords(prev => [...prev, { roll: student.roll, name: student.name, subject, date, status }])
    addToast(`Saved — ${student.name} marked ${status}`)
    setRoll(''); setStudent(null); setSubject(''); setStatus('')
  }

  const todayTotal   = records.filter(r => r.date === date).length
  const todayPresent = records.filter(r => r.date === date && r.status === 'Present').length
  const todayAbsent  = todayTotal - todayPresent

  const statCards = [
    { label: "Today's Records", value: todayTotal,   color: 'var(--blue)',  bg: 'rgba(79,142,247,0.08)',   border: 'rgba(79,142,247,0.2)' },
    { label: 'Present Today',   value: todayPresent, color: 'var(--green)', bg: 'rgba(52,211,153,0.08)',   border: 'rgba(52,211,153,0.2)' },
    { label: 'Absent Today',    value: todayAbsent,  color: 'var(--red)',   bg: 'rgba(248,113,113,0.08)',  border: 'rgba(248,113,113,0.2)' },
    { label: 'Total Saved',     value: records.length, color: 'var(--purple)', bg: 'rgba(167,139,250,0.08)', border: 'rgba(167,139,250,0.2)' },
  ]

  return (
    <div className="anim-fadeup">
      <div style={{ marginBottom: '1.75rem' }}>
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '1.6rem', color: 'var(--text)', marginBottom: '0.3rem' }}>
          Mark Attendance
        </h2>
        <p style={{ color: 'var(--text2)', fontSize: '0.9rem' }}>Record student presence for today's sessions</p>
      </div>

      {/* Stat row — full width 4 cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem', marginBottom: '1.75rem' }}>
        {statCards.map((s, i) => (
          <div key={i} style={{
            background: s.bg, border: `1px solid ${s.border}`,
            borderRadius: 16, padding: '1.25rem 1.5rem',
          }}>
            <span style={{ fontFamily: "'Syne',sans-serif", fontSize: '2.4rem', fontWeight: 800, color: s.color, lineHeight: 1, display: 'block', marginBottom: 6 }}>
              {s.value}
            </span>
            <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* Two column layout: form left, table right */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', alignItems: 'start' }}>

        {/* Form */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: 20, padding: '2rem' }}>
          <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)', marginBottom: '1.5rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border)' }}>
            New Attendance Entry
          </p>

          {/* Roll Number */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label className="field-label">Roll Number</label>
            <div style={{ display: 'flex', gap: 10 }}>
              <input className="field" style={{ flex: 1 }} type="number" min="1" max="61"
                placeholder="Enter roll number (1–61)"
                value={roll}
                onChange={e => { setRoll(e.target.value); setStudent(null); setRollErr('') }}
                onKeyDown={e => e.key === 'Enter' && fetchStudent()}
              />
              <button className="btn btn-ghost" style={{ padding: '0 1.25rem', minWidth: 80 }} onClick={fetchStudent}>
                Fetch
              </button>
            </div>
            {rollErr && (
              <p style={{ color: 'var(--red)', fontSize: '0.8rem', marginTop: 6, display: 'flex', alignItems: 'center', gap: 5 }}>
                <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01" strokeLinecap="round"/></svg>
                {rollErr}
              </p>
            )}
          </div>

          {/* Student found */}
          {student && (
            <div className="anim-slide" style={{
              background: 'rgba(79,142,247,0.08)', border: '1px solid rgba(79,142,247,0.25)',
              borderRadius: 12, padding: '0.85rem 1rem', marginBottom: '1.25rem',
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                background: 'var(--blue2)', color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '0.95rem',
              }}>{student.roll}</div>
              <div>
                <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)' }}>{student.name}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--blue)', marginTop: 2, fontFamily: 'monospace' }}>Roll No. {student.roll} · Found ✓</p>
              </div>
            </div>
          )}

          {/* Subject */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label className="field-label">Subject</label>
            <select className="field" value={subject} onChange={e => setSubject(e.target.value)}>
              <option value="">Select subject…</option>
              {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          {/* Date */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label className="field-label">Date</label>
            <input className="field" type="date" value={date} onChange={e => setDate(e.target.value)} />
          </div>

          {/* Status */}
          <div style={{ marginBottom: '1.75rem' }}>
            <label className="field-label">Attendance Status</label>
            <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
              {['Present', 'Absent'].map(s => (
                <button key={s} onClick={() => setStatus(s)} style={{
                  flex: 1, padding: '0.75rem',
                  border: `2px solid ${s === 'Present' ? 'var(--green)' : 'var(--red)'}`,
                  borderRadius: 12,
                  fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: '0.875rem',
                  cursor: 'pointer', transition: 'all 0.2s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
                  background: status === s ? (s === 'Present' ? 'var(--green)' : 'var(--red)') : 'transparent',
                  color: status === s ? (s === 'Present' ? '#0A0F1E' : '#fff') : (s === 'Present' ? 'var(--green)' : 'var(--red)'),
                }}>
                  {s === 'Present'
                    ? <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    : <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  }
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button className="btn btn-primary" style={{ width: '100%', padding: '0.9rem', fontSize: '0.95rem' }} onClick={save}>
            Save Attendance Record →
          </button>
        </div>

        {/* Recent records table */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: 20, overflow: 'hidden' }}>
          <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)' }}>Recent Records</p>
            <span className="chip chip-blue">{records.length} saved</span>
          </div>
          {records.length === 0 ? (
            <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--surface2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" style={{ color: 'var(--text3)' }}>
                  <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <p style={{ color: 'var(--text2)', fontWeight: 600, fontSize: '0.9rem' }}>No records yet</p>
              <p style={{ color: 'var(--text3)', fontSize: '0.82rem', marginTop: 5 }}>Saved entries will appear here</p>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="att-table">
                <thead><tr>
                  <th>Roll</th><th>Name</th><th>Subject</th><th>Date</th><th>Status</th>
                </tr></thead>
                <tbody>
                  {[...records].reverse().slice(0, 10).map((r, i) => (
                    <tr key={i}>
                      <td><span className="chip chip-blue" style={{ fontFamily: 'monospace' }}>{r.roll}</span></td>
                      <td style={{ fontWeight: 600 }}>{r.name}</td>
                      <td style={{ color: 'var(--text2)', fontSize: '0.8rem' }}>{r.subject}</td>
                      <td style={{ fontFamily: 'monospace', fontSize: '0.78rem', color: 'var(--text3)' }}>{r.date}</td>
                      <td><span className={`chip ${r.status === 'Present' ? 'chip-green' : 'chip-red'}`}>{r.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
