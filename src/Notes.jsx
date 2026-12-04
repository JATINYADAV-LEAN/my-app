import { useState } from 'react'

function Notes({ notes, onAdd, onDelete }) {
  const [text, setText] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (text.trim() === '') return
    onAdd(text.trim())
    setText('')
  }

  return (
    <section>
      <form className="add-form" onSubmit={handleSubmit}>
        <input
          className="field"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a note..."
          aria-label="New note"
        />
        <button className="btn-primary" type="submit">Add</button>
      </form>

      {notes.length === 0 ? (
        <p className="empty">No notes yet. Write your first one above.</p>
      ) : (
        <ul className="list">
          {notes.map((note) => (
            <li key={note.id} className="item">
              <p className="item-text">{note.text}</p>
              <button
                className="delete"
                onClick={() => onDelete(note.id)}
                aria-label="Delete note"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Notes
