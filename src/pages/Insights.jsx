import { SUBJECT_STATS } from '../data/index'

function AccentCard({ accent, label, children, delay = '' }) {
  return (
    <div className={`accent-card accent-${accent} anim-fadeup ${delay}`}>
      <p className="text-[10px] font-bold uppercase tracking-[0.12em] mb-3"
        style={{ color: accent === 'blue' ? 'var(--blue)' : accent === 'green' ? 'var(--green)' : accent === 'amber' ? 'var(--amber)' : 'var(--red)' }}>
        {label}
      </p>
      {children}
    </div>
  )
}

export default function Insights() {
  const atRisk   = SUBJECT_STATS.filter(s => s.pct < 75)
  const critical = SUBJECT_STATS.filter(s => s.pct < 60)
  const healthy  = SUBJECT_STATS.filter(s => s.pct >= 75)

  return (
    <div className="anim-fadeup">
      <div className="mb-6">
        <h2 className="font-display font-bold text-2xl mb-1" style={{ color: 'var(--text)' }}>Insights & Summary</h2>
        <p className="text-sm" style={{ color: 'var(--text2)' }}>Semester-wide attendance analysis and recommendations</p>
      </div>

      {/* Top KPI strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Semester Average', val: '79.5%', sub: 'Above threshold', color: 'var(--green)' },
          { label: 'Healthy Subjects', val: healthy.length,  sub: '≥75% attendance', color: 'var(--blue)' },
          { label: 'At Risk',          val: atRisk.length,   sub: '60–74% range', color: 'var(--amber)' },
          { label: 'Critical',         val: critical.length, sub: 'Below 60%', color: 'var(--red)' },
        ].map((k, i) => (
          <div key={i} className={`glass-2 p-4 anim-fadeup delay-${i+1}`}>
            <p className="stat-num text-2xl mb-0.5" style={{ color: k.color }}>{k.val}</p>
            <p className="text-xs font-semibold" style={{ color: 'var(--text2)' }}>{k.label}</p>
            <p className="text-[10px] mt-0.5" style={{ color: 'var(--text3)' }}>{k.sub}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        <AccentCard accent="blue" label="Overall Attendance Health" delay="delay-1">
          <p className="font-bold text-base mb-2" style={{ color: 'var(--text)' }}>
            Class average stands at 79.5% — above the 75% threshold
          </p>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text2)' }}>
            The semester is progressing well overall. March recorded the peak monthly attendance at 91%, while
            April dipped to 76%. Consistent monitoring will prevent any further decline heading into exams.
          </p>
        </AccentCard>

        <AccentCard accent="amber" label="Subjects Requiring Attention" delay="delay-2">
          <p className="text-sm mb-3" style={{ color: 'var(--text2)' }}>
            {atRisk.length} subject{atRisk.length !== 1 ? 's' : ''} are below the 75% minimum requirement:
          </p>
          <div className="flex flex-col gap-2">
            {atRisk.map(s => (
              <div
                key={s.subject}
                className="flex items-center justify-between px-4 py-2.5 rounded-xl"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
              >
                <span className="text-sm font-medium" style={{ color: 'var(--text)' }}>{s.subject}</span>
                <div className="flex items-center gap-2">
                  {s.pct < 60 && <span className="chip chip-red text-[10px]">⚠ Critical</span>}
                  <span className={`chip ${s.pct < 60 ? 'chip-red' : 'chip-amber'}`}>{s.pct}%</span>
                </div>
              </div>
            ))}
          </div>
        </AccentCard>

        <AccentCard accent="green" label="Positive Observations" delay="delay-3">
          <div className="flex flex-col gap-3">
            {[
              'Data Structure Lab leads the semester with 95% — a commendable class-wide effort.',
              'Lab sessions collectively outperform theory classes, reflecting strong practical engagement.',
              'March was the strongest month at 91%, correlating with pre-exam preparation activity.',
              `${healthy.length} out of 8 subjects are comfortably above the 75% attendance threshold.`,
            ].map((r, i) => (
              <div key={i} className="flex gap-3 items-start">
                <span className="text-xs mt-1 flex-shrink-0 font-bold" style={{ color: 'var(--green)' }}>→</span>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text2)' }}>{r}</p>
              </div>
            ))}
          </div>
        </AccentCard>

        <AccentCard accent="red" label="Conclusion & Action Items" delay="delay-4">
          <p className="font-bold text-base mb-3" style={{ color: 'var(--text)' }}>
            {critical.length} subject{critical.length !== 1 ? 's' : ''} demand immediate intervention
          </p>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text2)' }}>
            <strong style={{ color: 'var(--text)' }}>{critical.map(s => s.subject).join(', ')}</strong> {critical.length === 1 ? 'is' : 'are'} critically
            below the 60% mark. Faculty advisors must initiate one-on-one counselling sessions.
            A consolidated absentee report should be submitted to the HOD for departmental action.
          </p>
          <div className="flex flex-col gap-2">
            {[
              'Issue formal attendance warnings to students below 65%',
              'Submit consolidated absentee report to HOD by end of month',
              'Schedule remedial classes for Computer Graphics Lab',
            ].map((a, i) => (
              <div key={i} className="flex gap-2 items-center text-xs font-semibold px-3 py-2 rounded-lg"
                style={{ background: 'var(--red-dim)', color: 'var(--red)' }}>
                <span>{i + 1}.</span>{a}
              </div>
            ))}
          </div>
        </AccentCard>
      </div>
    </div>
  )
}
