import { useState } from 'react'
import Notes from './Notes'
import Tasks from './Tasks'

const NAV = [
  { id: 'tasks', label: 'Tasks', icon: '✅' },
  { id: 'notes', label: 'Notes', icon: '📝' },
]

function App() {
  const [view, setView] = useState('tasks')
  const current = NAV.find((item) => item.id === view)

  return (
    <div className="layout">
      <aside className="sidebar">
        <h1 className="brand">My Workspace</h1>
        <nav>
          {NAV.map((item) => (
            <button
              key={item.id}
              className={view === item.id ? 'nav-item active' : 'nav-item'}
              onClick={() => setView(item.id)}
            >
              <span aria-hidden="true">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="main">
        <h2 className="page-title">{current.label}</h2>
        {/* Both stay mounted so reminders keep running on either page */}
        <div hidden={view !== 'notes'}>
          <Notes />
        </div>
        <div hidden={view !== 'tasks'}>
          <Tasks />
        </div>
      </main>
    </div>
  )
}

export default App
