export function formatDate(value: string, options?: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    ...options,
  }).format(new Date(value))
}

export function formatDateTime(value: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value))
}

export function daysUntil(value: string) {
  const target = new Date(value).getTime()
  const now = Date.now()
  const diff = target - now

  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

export function fromNowLabel(value: string) {
  const diffDays = daysUntil(value)

  if (diffDays > 1) {
    return `in ${diffDays} days`
  }

  if (diffDays === 1) {
    return 'tomorrow'
  }

  if (diffDays === 0) {
    return 'today'
  }

  if (diffDays === -1) {
    return 'yesterday'
  }

  return `${Math.abs(diffDays)} days ago`
}
