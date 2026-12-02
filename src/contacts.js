import { readContacts } from './contact-import.js';
import { normalizeContacts } from './normalize.js';
import { mergeContacts } from './merge-contacts.js';
import { saveTable } from './tables.js';
import { contactReport, saveReports } from './reports.js';

export default function runContacts(directory, out) {
  const { sources, unknown, records } = readContacts(directory);
  const { normalized, rejected } = normalizeContacts(records);
  const { people, withoutKey } = mergeContacts(normalized);
  const rows = people.map(({ name, phone, email, sources }) => [name, phone, email, [...sources].join('; ')]);
  const path = saveTable(out, 'contacts.csv', ['имя', 'телефон', 'почта', 'источники'], rows);
  const report = contactReport({ sources, unknown, total: records.length, unique: people.length, rejected, withoutKey });
  console.log(report.summaryLines.join('\n'));
  console.log(`Таблица: ${path}`);
  saveReports(out, report);
}
