// Formatting and date helpers

export function getFutureDateISO(daysAhead = 7) {
  const date = new Date(Date.now() + daysAhead * 86400000);
  return date.toISOString().split('T')[0];
}

export function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatTime(timeString) {
  return timeString || '';
}

