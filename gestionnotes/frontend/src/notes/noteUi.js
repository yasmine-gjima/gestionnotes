export function priorityLabel(priority) {
  switch (priority) {
    case 'high':
      return 'Haute'
    case 'medium':
      return 'Moyenne'
    case 'low':
      return 'Basse'
    default:
      return priority
  }
}

export function priorityBadge(priority) {
  switch (priority) {
    case 'high':
      return 'bg-red-100 text-red-800 ring-1 ring-red-300'
    case 'medium':
      return 'bg-orange-100 text-orange-900 ring-1 ring-orange-300'
    case 'low':
      return 'bg-emerald-100 text-emerald-900 ring-1 ring-emerald-300'
    default:
      return 'bg-slate-100 text-slate-800 ring-1 ring-slate-300'
  }
}

export function filterNotes(notes, { priorityFilter, search }) {
  const q = search.trim().toLowerCase()
  return notes.filter((n) => {
    if (priorityFilter !== 'all' && n.priority !== priorityFilter) {
      return false
    }
    if (!q) return true
    const title = (n.title || '').toLowerCase()
    const content = (n.content || '').toLowerCase()
    return title.includes(q) || content.includes(q)
  })
}

export function exportNotesJson(notes) {
  const blob = new Blob([JSON.stringify(notes, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `notes-export-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
}
