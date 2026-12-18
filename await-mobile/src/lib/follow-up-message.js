const TONES = ['Polite', 'Firm', 'Final escalation'];

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T12:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function addCalendarDays(value, days) {
  if (!validDate(value) || !Number.isInteger(days)) throw new Error('Enter a valid date.');
  const date = new Date(value + 'T12:00:00Z');
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function displayDate(value) {
  if (!validDate(value)) return '';
  return new Date(value + 'T12:00:00Z').toLocaleDateString('en', {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  });
}

function createMessage(item, tone = 'Polite') {
  if (!TONES.includes(tone)) throw new Error('Choose a supported tone.');
  const contact = item.contact?.trim();
  const title = item.title?.trim() || 'this follow-up';
  const created = Number.isFinite(item.createdAt) ? new Date(item.createdAt) : null;
  const since = created && Number.isFinite(created.getTime())
    ? [created.getFullYear(), String(created.getMonth() + 1).padStart(2, '0'), String(created.getDate()).padStart(2, '0')].join('-') : '';
  const history = (Array.isArray(item.events) ? item.events : [])
    .filter(event => event && event.label !== 'Follow-up message sent' && typeof event.note === 'string' && event.note.trim())
    .sort((a, b) => (b.at || 0) - (a.at || 0))[0];
  const context = [
    since ? 'I have been tracking this since ' + displayDate(since) + '.' : '',
    validDate(item.lastContact) ? 'My last contact was on ' + displayDate(item.lastContact) + '.' : '',
    history ? 'My notes from our last contact: ' + history.note.trim() : '',
  ].filter(Boolean).join(' ');
  const request = {
    Polite: 'Could you please share an update and the expected next step when you have a moment?',
    Firm: 'Please provide a clear status update and a date for the next step.',
    'Final escalation': 'Please provide a final status and a resolution date. If this cannot be resolved, please share the appropriate escalation contact.',
  }[tone];
  return (contact ? 'Hello ' + contact + ',' : 'Hello,') + '\n\nI’m following up about ' + title + '.' +
    (context ? ' ' + context : '') + '\n\n' + request + '\n\nThank you.';
}

function sentEvent(message, tone, sentDate, nextDate, id, at) {
  if (!message.trim() || !TONES.includes(tone) || !validDate(sentDate) || !validDate(nextDate) || nextDate <= sentDate) {
    throw new Error('Add a message and a next check-in after the sent date.');
  }
  return { id, at, label: 'Follow-up message sent', note: message.trim(), tone, sentDate, nextDate };
}

module.exports = { TONES, validDate, addCalendarDays, displayDate, createMessage, sentEvent };
