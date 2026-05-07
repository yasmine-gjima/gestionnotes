import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/client'
import NoteForm from '../components/NoteForm'
import NoteList from '../components/NoteList'
import ToastStack from '../components/ToastStack'
import { useAuth } from '../context/AuthContext'
import { exportNotesJson, filterNotes } from '../notes/noteUi'
import { formatApiError } from '../utils/apiError'

let toastSeq = 0

export default function NotesPage() {
  const navigate = useNavigate()
  const { user, logout, fetchNotes, notes, notesLoading, isAuthenticated } = useAuth()
  const [editingNote, setEditingNote] = useState(null)
  const [formMountKey, setFormMountKey] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [toasts, setToasts] = useState([])
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [search, setSearch] = useState('')

  const pushToast = useCallback((message, type = 'success') => {
    const id = ++toastSeq
    setToasts((prev) => [...prev, { id, message, type }])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 4800)
  }, [])

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const visibleNotes = useMemo(
    () => filterNotes(notes, { priorityFilter, search }),
    [notes, priorityFilter, search],
  )

  useEffect(() => {
    if (isAuthenticated) {
      fetchNotes()
    }
  }, [isAuthenticated, fetchNotes])

  const handleSubmitNote = async (payload) => {
    setSubmitting(true)
    try {
      if (editingNote) {
        await api.put(`/notes/${editingNote.id}`, payload)
        pushToast('Note mise à jour.', 'success')
      } else {
        await api.post('/notes', payload)
        pushToast('Note créée.', 'success')
      }
      setEditingNote(null)
      setFormMountKey((k) => k + 1)
      await fetchNotes()
    } catch (e) {
      pushToast(formatApiError(e), 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (note) => {
    if (!window.confirm(`Supprimer la note « ${note.title} » ?`)) {
      return
    }
    try {
      await api.delete(`/notes/${note.id}`)
      pushToast('Note supprimée.', 'success')
      if (editingNote?.id === note.id) {
        setEditingNote(null)
      }
      await fetchNotes()
    } catch (e) {
      if (e.response?.status === 404) {
        pushToast('Note introuvable.', 'error')
      } else {
        pushToast(formatApiError(e), 'error')
      }
    }
  }

  const handleLogout = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  const handleExport = () => {
    exportNotesJson(visibleNotes)
    pushToast('Export JSON téléchargé.', 'success')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white pb-20">
      <header className="sticky top-0 z-10 border-b border-indigo-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
              Notes personnelles
            </p>
            <h1 className="text-xl font-bold text-slate-900">
              Bonjour, {user?.name}
            </h1>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-slate-800"
          >
            Déconnexion
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-8 px-4 py-8">
        <section className="rounded-xl bg-white/70 p-4 shadow-sm ring-1 ring-slate-200 md:p-5">
          <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:items-end md:gap-6">
            <div className="min-w-[160px] flex-1">
              <label htmlFor="search" className="mb-1 block text-xs font-medium text-slate-600">
                Rechercher
              </label>
              <input
                id="search"
                type="search"
                placeholder="Titre ou contenu…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>
            <div className="min-w-[160px]">
              <label htmlFor="filter-priority" className="mb-1 block text-xs font-medium text-slate-600">
                Filtrer par priorité
              </label>
              <select
                id="filter-priority"
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 md:w-56"
              >
                <option value="all">Toutes</option>
                <option value="low">Basse</option>
                <option value="medium">Moyenne</option>
                <option value="high">Haute</option>
              </select>
            </div>
            <button
              type="button"
              onClick={handleExport}
              className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm ring-1 ring-slate-300 hover:bg-slate-50 md:self-end"
            >
              Exporter (JSON)
            </button>
          </div>
        </section>

        <NoteForm
          key={`${editingNote?.id ?? 'new'}-${formMountKey}`}
          initialNote={editingNote}
          onSubmit={handleSubmitNote}
          onCancel={() => setEditingNote(null)}
          submitting={submitting}
        />

        {notesLoading ? (
          <p className="text-center text-slate-600">Chargement des notes…</p>
        ) : (
          <NoteList notes={visibleNotes} onEdit={setEditingNote} onDelete={handleDelete} />
        )}
      </main>

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  )
}
