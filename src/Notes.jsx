import { useState } from 'react'
import ReactMarkdown from 'react-markdown'

function Notes({ notes, onCreate, onUpdate, onDelete }) {
  const [selectedId, setSelectedId] = useState(null)

  // Newest first, sorted by creation so the list doesn't jump while you type
  const sorted = [...notes].sort((a, b) => b.id - a.id)
  const selected = sorted.find((n) => n.id === selectedId) ?? sorted[0] ?? null

  function handleCreate() {
    setSelectedId(onCreate())
  }

  function handleDelete() {
    if (!selected) return
    if (!window.confirm(`Delete "${selected.title || 'Untitled'}"?`)) return
    onDelete(selected.id)
    setSelectedId(null)
  }

  return (
    <div className="notes-layout">
      <aside className="note-list">
        <button className="btn-primary full" onClick={handleCreate}>
          + New note
        </button>

        {sorted.length === 0 ? (
          <p className="empty">No notes yet.</p>
        ) : (
          <ul className="list">
            {sorted.map((note) => (
              <li key={note.id}>
                <button
                  className={note.id === selected?.id ? 'note-card active' : 'note-card'}
                  onClick={() => setSelectedId(note.id)}
                >
                  <strong>{note.title || 'Untitled'}</strong>
                  <span>{note.body.slice(0, 60) || 'No content'}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </aside>

      <section className="note-editor">
        {selected ? (
          <>
            <input
              className="title-input"
              value={selected.title}
              onChange={(e) => onUpdate(selected.id, { title: e.target.value })}
              placeholder="Untitled"
              aria-label="Note title"
            />

            <textarea
              className="body-input"
              value={selected.body}
              onChange={(e) => onUpdate(selected.id, { body: e.target.value })}
              placeholder="Start writing in Markdown..."
              aria-label="Note body"
            />

            <p className="preview-label">Preview</p>
            <div className="preview">
              {selected.body.trim() ? (
                <ReactMarkdown>{selected.body}</ReactMarkdown>
              ) : (
                <p className="meta">Nothing to preview yet.</p>
              )}
            </div>

            <div className="note-editor-actions">
              <span>Last edited {new Date(selected.updatedAt).toLocaleString()}</span>
              <button className="danger-btn" onClick={handleDelete}>
                Delete note
              </button>
            </div>
          </>
        ) : (
          <p className="empty">Select a note or create a new one.</p>
        )}
      </section>
    </div>
  )
}

export default Notes
