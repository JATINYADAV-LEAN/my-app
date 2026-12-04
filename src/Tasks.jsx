import { useState } from 'react'

function Tasks({ tasks, projects, defaultProject, onAdd, onToggle, onDelete }) {
  const [text, setText] = useState('')
  const [dueAt, setDueAt] = useState('')
  const [priority, setPriority] = useState(4)
  const [project, setProject] = useState(null)

  // Use the project the user picked, or the one this page implies
  const selectedProject = project ?? defaultProject

  function handleSubmit(e) {
    e.preventDefault()
    if (text.trim() === '') return
    onAdd({ text: text.trim(), dueAt, priority, project: selectedProject })
    setText('')
    setDueAt('')
  }

  // Open tasks first, then by priority (P1 first)
  const sortedTasks = [...tasks].sort(
    (a, b) =>
      Number(a.done) - Number(b.done) || (a.priority ?? 4) - (b.priority ?? 4)
  )

  return (
    <section>
      <form className="add-form" onSubmit={handleSubmit}>
        <input
          className="field"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What do you need to do?"
          aria-label="New task"
        />
        <input
          className="field"
          type="datetime-local"
          value={dueAt}
          onChange={(e) => setDueAt(e.target.value)}
          aria-label="Reminder date and time"
        />
        <select
          className="field select"
          value={priority}
          onChange={(e) => setPriority(Number(e.target.value))}
          aria-label="Priority"
        >
          <option value={1}>P1</option>
          <option value={2}>P2</option>
          <option value={3}>P3</option>
          <option value={4}>P4</option>
        </select>
        <select
          className="field select"
          value={selectedProject}
          onChange={(e) => setProject(e.target.value)}
          aria-label="Project"
        >
          <option value="Inbox">Inbox</option>
          {projects.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
        <button className="btn-primary" type="submit">Add</button>
      </form>

      {tasks.length === 0 ? (
        <p className="empty">Nothing here yet.</p>
      ) : (
        <ul className="list">
          {sortedTasks.map((task) => {
            const overdue =
              task.dueAt && !task.done && new Date(task.dueAt).getTime() < Date.now()
            const p = task.priority ?? 4

            return (
              <li key={task.id} className="item">
                <input
                  type="checkbox"
                  className="check"
                  checked={task.done}
                  onChange={() => onToggle(task.id)}
                  aria-label={`Mark "${task.text}" as done`}
                />
                <div className="item-main">
                  <p className={task.done ? 'item-text done' : 'item-text'}>
                    {task.text}
                  </p>
                  <p className={overdue ? 'meta overdue' : 'meta'}>
                    {task.project ?? 'Inbox'}
                    {task.dueAt && ` · ${overdue ? 'Overdue · ' : ''}${new Date(task.dueAt).toLocaleString()}`}
                  </p>
                </div>
                <span className={`priority p${p}`}>P{p}</span>
                <button
                  className="delete"
                  onClick={() => onDelete(task.id)}
                  aria-label="Delete task"
                >
                  ×
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default Tasks
