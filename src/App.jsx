import { useState, useEffect } from 'react'
import Notes from './Notes'
import Tasks from './Tasks'

const NAV = [
  { id: 'tasks', label: 'Tasks', icon: '✅' },
  { id: 'notes', label: 'Notes', icon: '📝' },
]

function loadFromStorage(key) {
  const saved = localStorage.getItem(key)
  return saved ? JSON.parse(saved) : []
}

function App() {
  const [view, setView] = useState('tasks')
  const [notes, setNotes] = useState(() => loadFromStorage('notes'))
  const [tasks, setTasks] = useState(() => loadFromStorage('tasks'))

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  // Reminders live in App so they run no matter which page is open
  useEffect(() => {
    function checkReminders() {
      const now = Date.now()
      const due = tasks.filter(
        (t) => t.dueAt && !t.done && !t.notified && new Date(t.dueAt).getTime() <= now
      )
      if (due.length === 0) return

      due.forEach((t) => window.alert(`Reminder: ${t.text}`))
      const dueIds = due.map((t) => t.id)
      setTasks((prev) =>
        prev.map((t) => (dueIds.includes(t.id) ? { ...t, notified: true } : t))
      )
    }

    checkReminders()
    const timer = setInterval(checkReminders, 30000)
    return () => clearInterval(timer)
  }, [tasks])

  function addNote(text) {
    setNotes((prev) => [{ id: Date.now(), text }, ...prev])
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((n) => n.id !== id))
  }

  function addTask({ text, dueAt }) {
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), text, done: false, dueAt: dueAt || null, notified: false },
    ])
  }

  function toggleTask(id) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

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

        {view === 'notes' && (
          <Notes notes={notes} onAdd={addNote} onDelete={deleteNote} />
        )}
        {view === 'tasks' && (
          <Tasks
            tasks={tasks}
            onAdd={addTask}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        )}
      </main>
    </div>
  )
}

export default App
