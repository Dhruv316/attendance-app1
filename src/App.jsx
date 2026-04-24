import { useState } from 'react'
import Login          from './pages/Login'
import MarkAttendance from './pages/MarkAttendance'
import ViewAttendance from './pages/ViewAttendance'
import ClassData      from './pages/ClassData'
import Insights       from './pages/Insights'
import Chatbot        from './pages/Chatbot'
import Navbar         from './components/Navbar'
import TabBar         from './components/TabBar'
import Footer         from './components/Footer'
import Toast          from './components/Toast'
import { useToast }   from './hooks/useToast'

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [tab, setTab]           = useState('mark')
  const [records, setRecords]   = useState([])
  const { toasts, addToast }    = useToast()

  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Subtle background glow */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', width: 700, height: 700, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(37,99,235,0.06) 0%, transparent 70%)',
          top: -200, left: -150,
        }} />
        <div style={{
          position: 'absolute', width: 500, height: 500, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(79,142,247,0.04) 0%, transparent 70%)',
          bottom: -100, right: -100,
        }} />
      </div>

      <Toast toasts={toasts} />

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar onLogout={() => { setLoggedIn(false); setTab('mark'); setRecords([]) }} />
        <TabBar active={tab} onChange={setTab} />

        <main style={{
          flex: 1,
          width: '100%',
          padding: '2.5rem 3rem 5rem',
        }}>
          {tab === 'mark'     && <MarkAttendance records={records} setRecords={setRecords} addToast={addToast} />}
          {tab === 'view'     && <ViewAttendance records={records} />}
          {tab === 'data'     && <ClassData />}
          {tab === 'insights' && <Insights />}
          {tab === 'chatbot'  && <Chatbot />}
        </main>

        <Footer />
      </div>
    </div>
  )
}
