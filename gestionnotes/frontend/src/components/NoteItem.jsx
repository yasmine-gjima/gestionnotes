import { priorityBadge, priorityLabel } from '../notes/noteUi'

export default function NoteItem({ note, onEdit, onDelete }) {
  return (
    <article className="flex flex-col gap-3 rounded-xl bg-amber-50/90 p-4 shadow-md ring-1 ring-amber-200/80 md:flex-row md:items-start md:justify-between">
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="truncate text-lg font-semibold text-slate-900">{note.title}</h3>
          <span
            className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${priorityBadge(note.priority)}`}
          >
            {priorityLabel(note.priority)}
          </span>
        </div>
        {note.content ? (
          <p className="whitespace-pre-wrap text-sm text-slate-700">{note.content}</p>
        ) : (
          <p className="text-sm italic text-slate-500">Pas de contenu</p>
        )}
        <p className="text-xs text-slate-500">
          Créée le{' '}
          <time dateTime={note.created_at}>
            {note.created_at_formatted || note.created_at}
          </time>
        </p>
      </div>
      <div className="flex shrink-0 gap-2 md:flex-col">
        <button
          type="button"
          onClick={() => onEdit(note)}
          className="rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-indigo-700 shadow-sm ring-1 ring-indigo-200 hover:bg-indigo-50"
        >
          Modifier
        </button>
        <button
          type="button"
          onClick={() => onDelete(note)}
          className="rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-red-700 shadow-sm ring-1 ring-red-200 hover:bg-red-50"
        >
          Supprimer
        </button>
      </div>
    </article>
  )
}
