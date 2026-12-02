import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, sep } from 'node:path';
import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';

export const displayPath = path => path.split(sep).join('/');

export function parseTable(content, extension) {
  if (extension === '.json') {
    const records = JSON.parse(content.replace(/^\uFEFF/u, ''));
    if (!Array.isArray(records)) throw new Error('В таблице JSON ожидался список записей');
    const columns = Object.keys(records[0] ?? {});
    return { columns, rows: records.map(record => columns.map(key => record[key] ?? '')) };
  }
  const header = content.split(/\r?\n/u, 1)[0].replace(/"(?:[^"]|"")*"/gu, '');
  const delimiter = header.includes(';') ? ';' : ',';
  const [columns = [], ...rows] = parse(content, {
    bom: true, delimiter, skip_empty_lines: true, relax_column_count: true,
  });
  return { columns, rows };
}

export function readTable(file) {
  return parseTable(readFileSync(file.path, 'utf8'), file.extension);
}

export function saveTable(out, filename, columns, rows) {
  const path = join(out, filename);
  mkdirSync(out, { recursive: true });
  writeFileSync(path, stringify([columns, ...rows]));
  return displayPath(path);
}
