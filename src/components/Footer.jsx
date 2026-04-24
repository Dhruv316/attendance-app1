const TEAM = ['Yugandhara Gulab Rane', 'Tanvi Sunil Kokane', 'Rutuja Rajendra Jadhav', 'Sonam Satish Shinde']

export default function Footer() {
  return (
    <footer
      className="mt-auto py-8 text-center"
      style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)' }}
    >
      <p className="text-[10px] font-bold uppercase tracking-[0.15em] mb-3" style={{ color: 'var(--text3)' }}>
        Project Team
      </p>
      <div className="flex justify-center gap-6 flex-wrap mb-4">
        {TEAM.map(n => (
          <span key={n} className="text-sm font-medium" style={{ color: 'var(--text2)' }}>{n}</span>
        ))}
      </div>
      <p className="text-xs font-mono" style={{ color: 'var(--text3)' }}>
        © 2025 Attendance OS · All rights reserved
      </p>
    </footer>
  )
}
