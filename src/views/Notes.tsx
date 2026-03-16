import React, { useState } from 'react';
import { useGlobalState } from '../context/GlobalStateContext';
import type { Note, NoteCategory } from '../types';

export const Notes: React.FC = () => {
  const { state, dispatch } = useGlobalState();
  const [newNoteContent, setNewNoteContent] = useState('');
  const [newNoteCategory, setNewNoteCategory] = useState<NoteCategory>('General');
  const [filter, setFilter] = useState<NoteCategory | 'All'>('All');

  const categories: NoteCategory[] = ['General', 'Pending Tasks', 'Completed Tasks'];

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteContent.trim()) return;

    const newNote: Note = {
      id: Date.now().toString(),
      content: newNoteContent.trim(),
      category: newNoteCategory,
      createdAt: Date.now(),
    };

    dispatch({ type: 'ADD_NOTE', payload: newNote });
    dispatch({ type: 'ADD_NOTIFICATION', payload: { id: Date.now().toString(), message: 'Note saved', type: 'success' } });
    setNewNoteContent('');
  };

  const deleteNote = (id: string) => {
    dispatch({ type: 'DELETE_NOTE', payload: id });
    dispatch({ type: 'ADD_NOTIFICATION', payload: { id: Date.now().toString(), message: 'Note deleted', type: 'info' } });
  };

  const filteredNotes = state.notes
    .filter(n => filter === 'All' || n.category === filter)
    .sort((a, b) => b.createdAt - a.createdAt);

  return (
    <div className="animate-fade-in" style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Galaxy Notes</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Jot down your thoughts and observations.</p>
      </header>

      <form onSubmit={handleAddNote} style={styles.form} className="glass">
        <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
          <select 
            value={newNoteCategory} 
            onChange={(e) => setNewNoteCategory(e.target.value as NoteCategory)}
            style={styles.select}
          >
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        <textarea
          placeholder="What's on your mind?"
          value={newNoteContent}
          onChange={(e) => setNewNoteContent(e.target.value)}
          style={styles.textarea}
          rows={4}
        />
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '12px' }}>
          <button type="submit" style={styles.addBtn}>
            <i className="fas fa-save"></i> Save Note
          </button>
        </div>
      </form>

      <div style={styles.filterSection}>
        <button 
          onClick={() => setFilter('All')}
          style={{ ...styles.filterBtn, ...(filter === 'All' ? styles.filterBtnActive : {}) }}
        >
          All
        </button>
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            style={{ ...styles.filterBtn, ...(filter === cat ? styles.filterBtnActive : {}) }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={styles.notesGrid}>
        {filteredNotes.length === 0 ? (
          <div style={styles.emptyState}>No notes here. The void is empty.</div>
        ) : (
          filteredNotes.map(note => (
            <div key={note.id} className="glass" style={styles.noteCard}>
              <div style={styles.noteHeader}>
                <span style={styles.noteBadge}>{note.category}</span>
                <span style={styles.noteDate}>
                  {new Date(note.createdAt).toLocaleDateString()} {new Date(note.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <p style={styles.noteContent}>{note.content}</p>
              <div style={styles.noteFooter}>
                <button onClick={() => deleteNote(note.id)} style={styles.deleteBtn} title="Delete Note">
                  <i className="fas fa-trash"></i>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  header: {
    marginBottom: '32px',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 700,
    marginBottom: '8px',
    background: 'linear-gradient(to right, var(--secondary), var(--accent))',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  form: {
    display: 'flex',
    flexDirection: 'column' as const,
    padding: '24px',
    borderRadius: 'var(--radius-lg)',
    marginBottom: '32px',
    boxShadow: 'var(--shadow-sm)',
  },
  select: {
    padding: '10px 16px',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-tertiary)',
    color: 'var(--text-primary)',
    fontSize: '0.95rem',
    cursor: 'pointer',
    width: 'auto',
  },
  textarea: {
    width: '100%',
    padding: '16px',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-tertiary)',
    color: 'var(--text-primary)',
    fontSize: '1rem',
    resize: 'vertical' as const,
    minHeight: '100px',
  },
  addBtn: {
    padding: '10px 24px',
    borderRadius: 'var(--radius-md)',
    background: 'linear-gradient(135deg, var(--secondary), var(--accent))',
    color: 'white',
    fontSize: '1rem',
    fontWeight: 600,
    boxShadow: '0 4px 12px rgba(168, 85, 247, 0.3)',
    transition: 'transform 0.2s',
  },
  filterSection: {
    display: 'flex',
    gap: '12px',
    marginBottom: '24px',
    overflowX: 'auto' as const,
    paddingBottom: '8px',
  },
  filterBtn: {
    padding: '8px 16px',
    borderRadius: '20px',
    background: 'var(--bg-tertiary)',
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    fontWeight: 500,
    border: '1px solid var(--border-color)',
    whiteSpace: 'nowrap' as const,
  },
  filterBtnActive: {
    background: 'var(--primary-light)',
    color: 'var(--primary)',
    borderColor: 'var(--primary)',
  },
  notesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '20px',
  },
  noteCard: {
    display: 'flex',
    flexDirection: 'column' as const,
    padding: '20px',
    borderRadius: 'var(--radius-md)',
    transition: 'transform 0.2s, box-shadow 0.2s',
    minHeight: '200px',
  },
  noteHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '16px',
  },
  noteBadge: {
    padding: '4px 10px',
    borderRadius: '12px',
    fontSize: '0.75rem',
    fontWeight: 600,
    background: 'var(--primary-light)',
    color: 'var(--primary)',
  },
  noteDate: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
  },
  noteContent: {
    fontSize: '1rem',
    color: 'var(--text-primary)',
    whiteSpace: 'pre-wrap' as const,
    flex: 1,
    marginBottom: '16px',
  },
  noteFooter: {
    display: 'flex',
    justifyContent: 'flex-end',
    borderTop: '1px solid var(--border-light)',
    paddingTop: '12px',
  },
  deleteBtn: {
    color: 'var(--text-muted)',
    transition: 'color 0.2s',
    fontSize: '1.1rem',
  },
  emptyState: {
    gridColumn: '1 / -1',
    textAlign: 'center' as const,
    padding: '60px',
    color: 'var(--text-muted)',
    fontSize: '1.1rem',
    background: 'var(--bg-secondary)',
    borderRadius: 'var(--radius-lg)',
    border: '1px dashed var(--border-color)',
  }
};
