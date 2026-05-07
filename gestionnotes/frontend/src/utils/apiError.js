export function formatApiError(error) {
  const status = error.response?.status
  const data = error.response?.data

  if (status === 422 && data?.errors) {
    return Object.values(data.errors)
      .flat()
      .filter(Boolean)
      .join(' ')
  }

  if (data?.message) {
    return data.message
  }

  return error.message || 'Une erreur est survenue.'
}
