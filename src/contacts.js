import { readContacts } from './contact-import.js';

import { normalizeContacts } from './normalize.js';

export default function runContacts(directory) {
  const { sources, unknown, records } = readContacts(directory);
  for (const source of sources) console.log(`${source.name}: записей ${source.count}`);
  console.log(`Выгрузок прочитано: ${sources.length}, записей: ${records.length}`);
  if (unknown.length) {
    console.log(`Колонки без соответствия: ${unknown.map(({ column, source }) => `${column} (${source})`).join(', ')}`);
  }
  const { rejected } = normalizeContacts(records);
  console.log(`Отбраковано значений: ${rejected}`);
}
