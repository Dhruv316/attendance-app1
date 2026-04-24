import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, Cell
} from 'recharts'
import { MONTHLY_DATA, SUBJECT_STATS } from '../data/index'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="glass px-4 py-3 text-sm" style={{ border: '1px solid var(--border2)' }}>
      <p className="font-bold mb-2" style={{ color: 'var(--text)' }}>{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.fill }}>
          {p.name}: <strong>{p.value}%</strong>
        </p>
      ))}
    </div>
  )
}

export default function ClassData() {
  return (
    <div className="anim-fadeup">
      <div className="mb-6">
        <h2 className="font-display font-bold text-2xl mb-1" style={{ color: 'var(--text)' }}>Class Data</h2>
        <p className="text-sm" style={{ color: 'var(--text2)' }}>Aggregated attendance analytics for the semester</p>
      </div>

      <div className="flex flex-col gap-6">
        {/* Monthly chart */}
        <div className="glass p-6">
          <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
            <div>
              <p className="font-bold text-lg" style={{ color: 'var(--text)' }}>Monthly Overview</p>
              <p className="text-sm" style={{ color: 'var(--text2)' }}>Present vs Absent percentage per month</p>
            </div>
            <div className="flex gap-4">
              <span className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--green)' }}>
                <span className="w-2.5 h-2.5 rounded-sm" style={{ background: 'var(--green)' }} /> Present
              </span>
              <span className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--red)' }}>
                <span className="w-2.5 h-2.5 rounded-sm" style={{ background: 'var(--red)' }} /> Absent
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={MONTHLY_DATA} barGap={6} barCategoryGap="35%">
              <CartesianGrid strokeDasharray="2 4" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text3)', fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--text3)', fontFamily: 'JetBrains Mono' }} unit="%" axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
              <Bar dataKey="Present" fill="#34D399" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Absent"  fill="#F87171" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Subject-wise bars */}
        <div className="glass p-6">
          <div className="mb-6">
            <p className="font-bold text-lg" style={{ color: 'var(--text)' }}>Subject-wise Average Attendance</p>
            <p className="text-sm" style={{ color: 'var(--text2)' }}>Red = below 60% critical threshold</p>
          </div>
          <div className="flex flex-col gap-5">
            {SUBJECT_STATS.map((s, i) => {
              const color = s.pct < 60 ? 'var(--red)' : s.pct < 75 ? 'var(--amber)' : 'var(--green)'
              return (
                <div key={s.subject} className={`anim-fadeup delay-${Math.min(i+1,4)}`}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium" style={{ color: 'var(--text)' }}>{s.subject}</span>
                    <div className="flex items-center gap-2">
                      {s.pct < 60 && (
                        <span className="chip chip-red text-[10px]">⚠ Critical</span>
                      )}
                      <span className="font-mono text-sm font-bold" style={{ color }}>{s.pct}%</span>
                    </div>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--surface2)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${s.pct}%`, background: color }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Quick summary row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Class Average', val: '79.5%', color: 'var(--blue)' },
            { label: 'Best Month',    val: 'March',  color: 'var(--green)' },
            { label: 'Weakest Month', val: 'April',  color: 'var(--amber)' },
            { label: 'Critical Subjects', val: '1', color: 'var(--red)' },
          ].map((s, i) => (
            <div key={i} className={`glass-2 p-4 anim-fadeup delay-${i+1}`}>
              <p className="stat-num text-2xl mb-1" style={{ color: s.color }}>{s.val}</p>
              <p className="text-[11px] uppercase tracking-wider font-semibold" style={{ color: 'var(--text3)' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
