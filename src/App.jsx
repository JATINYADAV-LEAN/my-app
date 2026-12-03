import { useState } from 'react'
import Notes from './Notes'
import Tasks from './Tasks'

function App() {
  const [view, setView] = useState('notes')

  return (
    <div className="app">
      <h1>My Workspace</h1>

      <nav className="tabs">
        <button
          className={view === 'notes' ? 'tab active' : 'tab'}
          onClick={() => setView('notes')}
        >
          Notes
        </button>
        <button
          className={view === 'tasks' ? 'tab active' : 'tab'}
          onClick={() => setView('tasks')}
        >
          Tasks
        </button>
      </nav>

      {/* Both stay mounted so reminders keep running on either tab */}
      <div hidden={view !== 'notes'}>
        <Notes />
      </div>
      <div hidden={view !== 'tasks'}>
        <Tasks />
      </div>
    </div>
  )
}

export default App
