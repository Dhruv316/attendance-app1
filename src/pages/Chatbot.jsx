import { useState, useEffect, useRef } from 'react'

const QA = [
  {
    q: "What is the overall class attendance?",
    a: "The overall class attendance for this semester stands at 79.5%, which is above the minimum required threshold of 75%. The class is performing adequately, though certain subjects require immediate attention."
  },
  {
    q: "Which subject has the lowest attendance?",
    a: "Computer Graphics Lab currently has the lowest attendance at 57%. This is critically below the 60% threshold and requires urgent faculty intervention. Students enrolled in this subject have been flagged for counselling."
  },
  {
    q: "Which subject has the highest attendance?",
    a: "Data Structure Lab leads the semester with an attendance of 95%. This reflects strong student engagement in practical sessions and is commendable performance by both students and faculty."
  },
  {
    q: "How many students are there in the class?",
    a: "There are 61 students currently registered in the system. All students are enrolled across 8 subjects for this semester."
  },
  {
    q: "Which students are at risk of being barred?",
    a: "Students with attendance below 75% in any subject are at risk. Those below 60% are at critical risk of being barred from examinations. Please refer to the Insights tab for a subject-wise breakdown and the View Attendance tab to check individual student records."
  },
  {
    q: "What is the minimum attendance required?",
    a: "The minimum required attendance is 75% per subject. Students falling between 60–74% receive a formal warning. Those below 60% are at critical risk and may be debarred from appearing in the end-semester examinations."
  },
  {
    q: "How was attendance in March?",
    a: "March recorded the highest monthly attendance this semester at 91%. This is likely attributed to increased student activity during pre-examination preparation. It was the strongest performing month across all subjects."
  },
  {
    q: "Which month had the worst attendance?",
    a: "April recorded the lowest monthly attendance at 76%, with an absence rate of 24%. This dip is a concern and warrants closer monitoring in the coming weeks to prevent further decline."
  },
  {
    q: "How many subjects are below 75%?",
    a: "Currently, 4 subjects are below the 75% required threshold: Digital Logic & Computer Architecture (73%), Computer Graphics (68%), Discrete Structures and Graph Theory (78% — borderline), and Computer Graphics Lab (57% — critical)."
  },
  {
    q: "What is the attendance for Computer Graphics?",
    a: "Computer Graphics has an average attendance of 68%, which falls below the 75% minimum requirement. It is in the warning zone. Faculty are advised to follow up with students who are frequently absent in this subject."
  },
  {
    q: "How do I mark attendance?",
    a: "To mark attendance: navigate to the 'Mark Attendance' tab, enter the student's roll number and click Fetch, select the subject and date, then choose Present or Absent. Finally, click 'Save Attendance Record'. The system will prevent duplicate entries for the same student, subject, and date."
  },
  {
    q: "Can I edit attendance after saving?",
    a: "Currently, the system does not support editing of saved attendance records. Please ensure all details are correct before saving. If an incorrect entry has been made, please contact the system administrator for manual correction."
  },
  {
    q: "What happens if attendance drops below 60%?",
    a: "If a student's attendance drops below 60% in any subject, they are classified as critically deficient. The faculty advisor is expected to initiate a counselling session, issue a formal warning letter, and submit a report to the Head of Department for further action."
  },
  {
    q: "How many lab subjects are there?",
    a: "There are 3 lab subjects this semester: Data Structure Lab, Digital Logic & Computer Architecture Lab, and Computer Graphics Lab. Lab sessions collectively show higher attendance than theory subjects, with DS Lab leading at 95%."
  },
  {
    q: "Who are the project team members?",
    a: "This system was developed by a team of 4 students: Harsh Bhosale, Rohit Karkande, Prathamesh Magare, and Siddhesh Gate. The project is part of their academic curriculum submission."
  },
]

const GREETING = "Good day. I am the Attendance OS Assistant. I can answer pre-defined queries related to attendance records, policies, and system usage. Please select a question below to get started."

function TypingIndicator() {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10 }}>
      <div style={{
        width: 34, height: 34, borderRadius: 10, flexShrink: 0,
        background: 'linear-gradient(135deg, #1D4ED8, #4F8EF7)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '0.7rem', fontWeight: 800, color: '#fff', fontFamily: "'Syne',sans-serif",
      }}>AI</div>
      <div style={{
        padding: '0.75rem 1.1rem',
        background: 'var(--surface2)',
        border: '1px solid var(--border2)',
        borderRadius: '16px 16px 16px 4px',
        display: 'flex', alignItems: 'center', gap: 5,
      }}>
        {[0, 1, 2].map(i => (
          <span key={i} style={{
            width: 7, height: 7, borderRadius: '50%',
            background: 'var(--text3)',
            display: 'inline-block',
            animation: `blink 1.2s ${i * 0.2}s infinite`,
          }} />
        ))}
      </div>
    </div>
  )
}

function BotMessage({ text }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10 }}>
      <div style={{
        width: 34, height: 34, borderRadius: 10, flexShrink: 0,
        background: 'linear-gradient(135deg, #1D4ED8, #4F8EF7)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '0.7rem', fontWeight: 800, color: '#fff', fontFamily: "'Syne',sans-serif",
      }}>AI</div>
      <div style={{
        maxWidth: '78%',
        padding: '0.85rem 1.1rem',
        background: 'var(--surface2)',
        border: '1px solid var(--border2)',
        borderRadius: '16px 16px 16px 4px',
        fontSize: '0.875rem',
        lineHeight: 1.65,
        color: 'var(--text)',
      }}>
        {text}
      </div>
    </div>
  )
}

function UserMessage({ text }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
      <div style={{
        maxWidth: '78%',
        padding: '0.85rem 1.1rem',
        background: 'var(--blue2)',
        borderRadius: '16px 16px 4px 16px',
        fontSize: '0.875rem',
        lineHeight: 1.65,
        color: '#fff',
        fontWeight: 500,
      }}>
        {text}
      </div>
    </div>
  )
}

export default function Chatbot() {
  const [messages, setMessages] = useState([{ from: 'bot', text: GREETING }])
  const [typing, setTyping]     = useState(false)
  const [asked, setAsked]       = useState(new Set())
  const bottomRef = useRef()

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const ask = (qa) => {
    if (typing) return
    setMessages(m => [...m, { from: 'user', text: qa.q }])
    setAsked(s => new Set([...s, qa.q]))
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages(m => [...m, { from: 'bot', text: qa.a }])
    }, 1200 + Math.random() * 600)
  }

  const remaining = QA.filter(qa => !asked.has(qa.q))
  const allAsked  = remaining.length === 0

  return (
    <div className="anim-fadeup" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 210px)', minHeight: 540 }}>
      <div style={{ marginBottom: '1.25rem' }}>
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '1.6rem', color: 'var(--text)', marginBottom: '0.3rem' }}>
          AI Assistant
        </h2>
        <p style={{ color: 'var(--text2)', fontSize: '0.9rem' }}>
          Select a question below — the assistant will respond formally and professionally
        </p>
      </div>

      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--surface)',
        border: '1px solid var(--border2)',
        borderRadius: 20,
        overflow: 'hidden',
      }}>
        {/* Chat area */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}>
          {messages.map((m, i) => (
            m.from === 'bot'
              ? <BotMessage key={i} text={m.text} />
              : <UserMessage key={i} text={m.text} />
          ))}
          {typing && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>

        {/* Question buttons */}
        <div style={{
          borderTop: '1px solid var(--border2)',
          padding: '1rem 1.25rem',
          background: 'var(--surface2)',
        }}>
          {allAsked ? (
            <div style={{ textAlign: 'center', padding: '0.75rem', color: 'var(--text3)', fontSize: '0.85rem' }}>
              ✓ All questions have been answered. You may review the conversation above.
            </div>
          ) : (
            <>
              <p style={{
                fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase',
                letterSpacing: '0.1em', color: 'var(--text3)', marginBottom: '0.75rem',
              }}>
                Select a question ({remaining.length} remaining)
              </p>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                maxHeight: 160,
                overflowY: 'auto',
              }}>
                {remaining.map((qa, i) => (
                  <button
                    key={i}
                    onClick={() => ask(qa)}
                    disabled={typing}
                    style={{
                      padding: '0.45rem 0.9rem',
                      background: 'var(--surface)',
                      border: '1px solid var(--border2)',
                      borderRadius: 8,
                      fontSize: '0.8rem',
                      fontWeight: 500,
                      fontFamily: "'Plus Jakarta Sans',sans-serif",
                      color: typing ? 'var(--text3)' : 'var(--text2)',
                      cursor: typing ? 'not-allowed' : 'pointer',
                      transition: 'all 0.15s',
                      opacity: typing ? 0.5 : 1,
                      textAlign: 'left',
                    }}
                    onMouseEnter={e => { if (!typing) { e.currentTarget.style.borderColor = 'var(--blue)'; e.currentTarget.style.color = 'var(--blue)' }}}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border2)'; e.currentTarget.style.color = 'var(--text2)' }}
                  >
                    {qa.q}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
