const placeholders = new Set(['-', '—', 'n/a', 'null']);

function clean(value) {
  const trimmed = value.trim();
  return placeholders.has(trimmed.toLowerCase()) ? '' : trimmed;
}

function normalizePhone(raw) {
  const digits = raw.replace(/\D/gu, '');
  return [10, 11].includes(digits.length) ? '7' + digits.slice(-10) : '';
}

function normalizeEmail(raw) {
  const parts = raw.split('@');
  return parts.length === 2 && parts.every(Boolean) ? raw.toLowerCase() : '';
}

export function normalizeContacts(records) {
  let rejected = 0;
  const normalized = records.map(record => {
    const rawPhone = clean(record.phone);
    const rawEmail = clean(record.email);
    const phone = normalizePhone(rawPhone);
    const email = normalizeEmail(rawEmail);
    if (rawPhone && !phone) rejected++;
    if (rawEmail && !email) rejected++;
    const name = clean(record.name).toLowerCase().split(/\s+/u)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    return { ...record, name, phone, email };
  });
  return { normalized, rejected };
}
