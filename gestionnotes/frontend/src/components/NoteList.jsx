import NoteItem from './NoteItem'

export default function NoteList({ notes, onEdit, onDelete }) {
  if (!notes.length) {
    return (
      <p className="rounded-xl bg-white p-8 text-center text-slate-600 shadow ring-1 ring-slate-200">
        Aucune note pour le moment. Créez-en une ci-dessus.
      </p>
    )
  }

  return (
    <ul className="grid gap-4">
      {notes.map((note) => (
        <li key={note.id}>
          <NoteItem note={note} onEdit={onEdit} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  )
}
