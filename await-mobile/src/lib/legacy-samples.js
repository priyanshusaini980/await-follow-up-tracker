// Identify only untouched examples from the original demo. Any edits or
// additional fields keep the record, including a changed date or attachment.
const samples = {
  s1: ['Refund for duplicate payment', 'Refund', 'Northstar Mobile', 'Support confirmed the duplicate charge is being reviewed.', 'waiting', 35, 0, -4, 'Follow-up added'],
  s2: ['Application status', 'Application', 'Product design internship', 'Sent the application last week.', 'waiting', 20, 2, -6, 'Application added'],
  s3: ['Laptop repair estimate', 'Repair', 'City Tech Repairs', 'They were waiting for a replacement part.', 'follow-up', 55, -2, -7, 'Repair follow-up added'],
  s4: ['Reply about weekend plans', 'Reply', 'Maya', '', 'waiting', 10, 4, -1, 'Follow-up added'],
};

function localDayOffset(timestamp, days) {
  const date = new Date(timestamp);
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function isLegacySampleId(id) {
  return typeof id === 'string' && Object.prototype.hasOwnProperty.call(samples, id);
}

function isUntouchedSample(record) {
  const sample = record && Object.prototype.hasOwnProperty.call(samples, record.id) ? samples[record.id] : null;
  if (!sample || !Number.isFinite(record.createdAt)) return false;
  const [title, category, contact, notes, status, progress, dueOffset, contactOffset, eventLabel] = sample;
  const allowed = ['id', 'title', 'category', 'contact', 'dueDate', 'lastContact', 'notes', 'status', 'progress', 'createdAt', 'attachments', 'repeatDays', 'events'];
  const event = Array.isArray(record.events) && record.events.length === 1 ? record.events[0] : null;
  return Object.keys(record).every(key => allowed.includes(key))
    && record.title === title && record.category === category && record.contact === contact
    && record.notes === notes && record.status === status && record.progress === progress
    && record.dueDate === localDayOffset(record.createdAt, dueOffset)
    && record.lastContact === localDayOffset(record.createdAt, contactOffset)
    && Array.isArray(record.attachments) && record.attachments.length === 0 && record.repeatDays === 0
    && event && Object.keys(event).every(key => ['id', 'label', 'at'].includes(key))
    && event.id === `e${record.id.slice(1)}` && event.label === eventLabel
    && Number.isFinite(event.at) && Math.abs(event.at - record.createdAt) < 2000;
}

function removeUntouchedSamples(records) {
  return records.filter(record => !isUntouchedSample(record));
}

module.exports = { isLegacySampleId, isUntouchedSample, removeUntouchedSamples };
