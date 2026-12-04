import { useState } from 'react'

function Tasks({ tasks, onAdd, onToggle, onDelete }) {
  const [text, setText] = useState('')
  const [dueAt, setDueAt] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (text.trim() === '') return
    onAdd({ text: text.trim(), dueAt })
    setText('')
    setDueAt('')
  }

  // Open tasks first, completed tasks at the bottom
  const sortedTasks = [...tasks].sort((a, b) => Number(a.done) - Number(b.done))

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
        <button className="btn-primary" type="submit">Add</button>
      </form>

      {tasks.length === 0 ? (
        <p className="empty">No tasks yet. Add one above.</p>
      ) : (
        <ul className="list">
          {sortedTasks.map((task) => {
            const overdue =
              task.dueAt && !task.done && new Date(task.dueAt).getTime() < Date.now()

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
                  <p className={task.done ? 'item-text done' : 'item-text'}>{task.text}</p>
                  {task.dueAt && (
                    <p className={overdue ? 'meta overdue' : 'meta'}>
                      {overdue && 'Overdue · '}
                      {new Date(task.dueAt).toLocaleString()}
                    </p>
                  )}
                </div>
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
