import { readContacts } from './contact-import.js';

import { normalizeContacts } from './normalize.js';

import { mergeContacts } from './merge-contacts.js';
import { saveTable } from './tables.js';

export default function runContacts(directory, out) {
  const { sources, unknown, records } = readContacts(directory);
  for (const source of sources) console.log(`${source.name}: записей ${source.count}`);
  console.log(`Выгрузок прочитано: ${sources.length}, записей: ${records.length}`);
  if (unknown.length) {
    console.log(`Колонки без соответствия: ${unknown.map(({ column, source }) => `${column} (${source})`).join(', ')}`);
  }
  const { normalized, rejected } = normalizeContacts(records);
  const { people, withoutKey } = mergeContacts(normalized);
  const rows = people.map(({ name, phone, email, sources }) => [name, phone, email, [...sources].join('; ')]);
  const path = saveTable(out, 'contacts.csv', ['имя', 'телефон', 'почта', 'источники'], rows);
  console.log(`Уникальных контактов: ${people.length}`);
  console.log(`Отбраковано значений: ${rejected}, записей без телефона и почты: ${withoutKey}`);
  console.log(`Таблица: ${path}`);
}
