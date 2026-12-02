import { displayPath, readTable, saveTable } from './tables.js';

const columns = ['путь', 'имя', 'тип', 'размер', 'хеш', 'статус', 'основная копия', 'строк', 'колонки'];

export function saveRegistry(out, files) {
  const rows = files.map(file => {
    const table = file.type === 'табличный документ' && file.status === 'документ' ? readTable(file) : null;
    return [
      displayPath(file.path), file.name, file.type, file.size, file.hash, file.status, displayPath(file.original),
      table?.rows.length ?? '', table?.columns.join('; ') ?? '',
    ];
  });
  return saveTable(out, 'registry.csv', columns, rows);
}
