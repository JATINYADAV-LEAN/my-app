import { useState } from 'react'
import ReactMarkdown from 'react-markdown'

const LINK_PATTERN = /\[\[([^\]]+)\]\]/g
const NOTE_PREFIX = '#note='

// Turn [[Note title]] into a Markdown link that points to #note=<title>
function linkifyWikiLinks(body) {
  return body.replace(
    LINK_PATTERN,
    (_, title) => `[${title}](${NOTE_PREFIX}${encodeURIComponent(title.trim())})`
  )
}

function findNoteByTitle(notes, title) {
  const target = title.trim().toLowerCase()
  return notes.find((n) => n.title.trim().toLowerCase() === target)
}

// Notes whose body contains [[this note's title]]
function findBacklinks(notes, note) {
  const target = note.title.trim().toLowerCase()
  if (!target) return []

  return notes.filter((n) => {
    if (n.id === note.id) return false
    return [...n.body.matchAll(LINK_PATTERN)].some(
      (m) => m[1].trim().toLowerCase() === target
    )
  })
}

function Notes({ notes, onCreate, onUpdate, onDelete }) {
  const [selectedId, setSelectedId] = useState(null)

  const sorted = [...notes].sort((a, b) => b.id - a.id)
  const selected = sorted.find((n) => n.id === selectedId) ?? sorted[0] ?? null
  const backlinks = selected ? findBacklinks(notes, selected) : []

  function handleCreate() {
    setSelectedId(onCreate())
  }

  // Open the note with this title, or create it if it doesn't exist
  function openOrCreate(title) {
    const match = findNoteByTitle(notes, title)
    if (match) {
      setSelectedId(match.id)
      return
    }
    const id = onCreate()
    onUpdate(id, { title: title.trim() })
    setSelectedId(id)
  }

  function handleDelete() {
    if (!selected) return
    if (!window.confirm(`Delete "${selected.title || 'Untitled'}"?`)) return
    onDelete(selected.id)
    setSelectedId(null)
  }

  // How links inside the preview are rendered
  const markdownComponents = {
    a({ href, children }) {
      if (!href?.startsWith(NOTE_PREFIX)) {
        return (
          <a href={href} target="_blank" rel="noreferrer">
            {children}
          </a>
        )
      }

      const title = decodeURIComponent(href.slice(NOTE_PREFIX.length))
      const exists = Boolean(findNoteByTitle(notes, title))

      return (
        <button
          type="button"
          className={exists ? 'wiki-link' : 'wiki-link missing'}
          onClick={() => openOrCreate(title)}
        >
          {children}
        </button>
      )
    },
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
              placeholder="Write in Markdown. Link notes with [[Note title]]."
              aria-label="Note body"
            />

            <p className="preview-label">Preview</p>
            <div className="preview">
              {selected.body.trim() ? (
                <ReactMarkdown components={markdownComponents}>
                  {linkifyWikiLinks(selected.body)}
                </ReactMarkdown>
              ) : (
                <p className="meta">Nothing to preview yet.</p>
              )}
            </div>

            <p className="preview-label">Linked from</p>
            {backlinks.length === 0 ? (
              <p className="meta">No notes link here yet.</p>
            ) : (
              <ul className="backlinks">
                {backlinks.map((n) => (
                  <li key={n.id}>
                    <button className="wiki-link" onClick={() => setSelectedId(n.id)}>
                      {n.title || 'Untitled'}
                    </button>
                  </li>
                ))}
              </ul>
            )}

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
