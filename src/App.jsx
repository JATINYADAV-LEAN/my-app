import { useState, useEffect } from 'react'
import Notes from './Notes'
import Tasks from './Tasks'

const BASE_NAV = [
  { id: 'today', label: 'Today', icon: '📅' },
  { id: 'upcoming', label: 'Upcoming', icon: '🗓️' },
  { id: 'inbox', label: 'Inbox', icon: '📥' },
  { id: 'notes', label: 'Notes', icon: '📝' },
]

function loadFromStorage(key, fallback = []) {
  const saved = localStorage.getItem(key)
  return saved ? JSON.parse(saved) : fallback
}

// Older notes stored only `text`. Convert them to title + body.
function loadNotes() {
  return loadFromStorage('notes').map((n) =>
    n.title !== undefined
      ? n
      : { id: n.id, title: n.text ?? '', body: '', updatedAt: n.id }
  )
}

function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

// Which tasks belong to a view
function tasksForView(view, tasks) {
  const now = new Date()

  if (view === 'today') {
    return tasks.filter((t) => {
      if (t.done || !t.dueAt) return false
      const due = new Date(t.dueAt)
      return due < now || isSameDay(due, now)
    })
  }

  if (view === 'upcoming') {
    return tasks
      .filter((t) => {
        if (t.done || !t.dueAt) return false
        const due = new Date(t.dueAt)
        return due > now && !isSameDay(due, now)
      })
      .sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt))
  }

  if (view === 'inbox') {
    return tasks.filter((t) => (t.project ?? 'Inbox') === 'Inbox')
  }

  if (view.startsWith('project:')) {
    const name = view.slice('project:'.length)
    return tasks.filter((t) => t.project === name)
  }

  return []
}

function App() {
  const [view, setView] = useState('today')
  const [notes, setNotes] = useState(loadNotes)
  const [tasks, setTasks] = useState(() => loadFromStorage('tasks'))
  const [projects, setProjects] = useState(() => loadFromStorage('projects'))
  const [newProject, setNewProject] = useState('')

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    localStorage.setItem('projects', JSON.stringify(projects))
  }, [projects])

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

  // Returns the new note's id so the Notes page can select it
  function createNote() {
    const id = Date.now()
    setNotes((prev) => [{ id, title: '', body: '', updatedAt: id }, ...prev])
    return id
  }

  function updateNote(id, changes) {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...changes, updatedAt: Date.now() } : n))
    )
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((n) => n.id !== id))
  }

  function addTask({ text, dueAt, priority, project }) {
    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        text,
        done: false,
        dueAt: dueAt || null,
        notified: false,
        priority,
        project,
      },
    ])
  }

  function toggleTask(id) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  function handleAddProject(e) {
    e.preventDefault()
    const name = newProject.trim()
    if (!name || name === 'Inbox' || projects.includes(name)) return
    setProjects((prev) => [...prev, name])
    setNewProject('')
    setView(`project:${name}`)
  }

  const isProjectView = view.startsWith('project:')
  const projectName = isProjectView ? view.slice('project:'.length) : null
  const pageTitle = isProjectView
    ? projectName
    : BASE_NAV.find((item) => item.id === view)?.label

  function renderNav(id, icon, label) {
    const count =
      id === 'notes' ? null : tasksForView(id, tasks).filter((t) => !t.done).length

    return (
      <button
        key={id}
        className={view === id ? 'nav-item active' : 'nav-item'}
        onClick={() => setView(id)}
      >
        <span aria-hidden="true">{icon}</span>
        {label}
        {count > 0 && <span className="count">{count}</span>}
      </button>
    )
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <h1 className="brand">My Workspace</h1>

        <nav className="nav-group">
          {BASE_NAV.map((item) => renderNav(item.id, item.icon, item.label))}
        </nav>

        <h3 className="nav-heading">Projects</h3>
        <nav className="nav-group">
          {projects.map((name) => renderNav(`project:${name}`, '📁', name))}
        </nav>

        <form className="project-form" onSubmit={handleAddProject}>
          <input
            className="field"
            value={newProject}
            onChange={(e) => setNewProject(e.target.value)}
            placeholder="New project"
            aria-label="New project name"
          />
          <button className="btn-primary" type="submit">+</button>
        </form>
      </aside>

      <main className="main">
        {view !== 'notes' && <h2 className="page-title">{pageTitle}</h2>}

        {view === 'notes' ? (
          <Notes
            notes={notes}
            onCreate={createNote}
            onUpdate={updateNote}
            onDelete={deleteNote}
          />
        ) : (
          <Tasks
            key={view}
            tasks={tasksForView(view, tasks)}
            projects={projects}
            defaultProject={isProjectView ? projectName : 'Inbox'}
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
