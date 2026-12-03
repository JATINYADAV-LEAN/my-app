import { useState, useEffect } from 'react'

function Notes() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('notes')
    return saved ? JSON.parse(saved) : []
  })
  const [text, setText] = useState('')

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  function addNote(e) {
    e.preventDefault()
    if (text.trim() === '') return
    setNotes([{ id: Date.now(), text: text.trim() }, ...notes])
    setText('')
  }

  function deleteNote(id) {
    setNotes(notes.filter((n) => n.id !== id))
  }

  return (
    <section>
      <form className="add-form" onSubmit={addNote}>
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
                onClick={() => deleteNote(note.id)}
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
