import { useState } from 'react'

function App() {
  const [notes, setNotes] = useState([])
  const [text, setText] = useState('')

  function addNote() {
    if (text.trim() === '') return
    setNotes([...notes, { id: Date.now(), text }])
    setText('')
  }

  return (
    <div style={{ maxWidth: 500, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>My Notes</h1>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a note..."
      />
      <button onClick={addNote}>Add</button>

      <ul>
        {notes.map((note) => (
          <li key={note.id}>{note.text}</li>
        ))}
      </ul>
    </div>
  )
}

export default App
