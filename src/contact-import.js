import { columnMap } from './column-map.js';
import { listFiles } from './directory.js';
import { classify } from './classify.js';
import { readTable } from './tables.js';

const fields = new Map(Object.entries(columnMap).flatMap(([field, names]) => names.map(name => [name, field])));

export function readContacts(directory) {
  const sources = [];
  const unknown = [];
  const records = [];
  const files = listFiles(directory).map(classify);
  for (const file of files) {
    if (file.type !== 'табличный документ' || file.status !== 'документ') continue;
    const { columns, rows } = readTable(file);
    const schema = columns.map(column => fields.get(column.trim().toLowerCase()));
    if (!schema.includes('phone') && !schema.includes('email')) continue;
    sources.push({ name: file.name, count: rows.length });
    columns.forEach((column, i) => {
      if (!schema[i]) unknown.push({ column, source: file.name });
    });
    for (const row of rows) {
      const entry = { name: '', phone: '', email: '', source: file.name };
      schema.forEach((field, i) => {
        if (field && !entry[field]) entry[field] = String(row[i] ?? '');
      });
      records.push(entry);
    }
  }
  return { sources, unknown, records };
}
