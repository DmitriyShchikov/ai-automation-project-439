import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { displayPath } from './tables.js';

export function fileReport(files, summary, duplicates) {
  const relativePaths = new Map(files.map(file => [file.path, file.relativePath]));
  const manual = [];
  const other = [];
  const groups = new Map();
  for (const file of files) {
    if (file.status === 'требует ручного разбора') manual.push(file.relativePath);
    if (file.status === 'постороннее') other.push(file.relativePath);
    if (!file.original) continue;
    const original = relativePaths.get(file.original);
    const group = groups.get(original) ?? { files: [original], extraBytes: 0 };
    group.files.push(file.relativePath);
    group.extraBytes += file.size;
    groups.set(original, group);
  }
  const duplicateGroups = [...groups.values()];
  const data = { command: 'files', summary, manual, other, duplicates, duplicateGroups };
  const summaryLines = [
    `Файлов найдено: ${summary.total}`,
    `Табличных документов: ${summary.tables}, текстовых: ${summary.texts}, непарсимых: ${summary.unreadable}`,
    `Документов: ${summary.documents}, требуют ручного разбора: ${summary.manual}, посторонних: ${summary.other}`,
    `Дубликатов найдено: ${duplicates} в ${duplicateGroups.length} группах`,
  ];
  const lines = [
    ...summaryLines,
    '', `Требуют ручного разбора (${manual.length})`, ...manual.map(path => `  ${path}`),
    '', `Посторонние файлы, кандидаты на удаление (${other.length})`, ...other.map(path => `  ${path}`),
    '', 'Группы дубликатов',
  ];
  duplicateGroups.forEach(({ files: paths, extraBytes }, index) => {
    lines.push('', `Группа ${index + 1}, лишний размер: ${extraBytes} байт`, ...paths.map(path => `  ${path}`));
  });
  return { data, lines, summaryLines };
}

export function contactReport({ sources, unknown, total, unique, rejected, withoutKey }) {
  const data = { command: 'contacts', sources, unknown, total, unique, rejected, withoutKey };
  const summaryLines = [
    ...sources.map(source => `${source.name}: записей ${source.count}`),
    `Выгрузок прочитано: ${sources.length}, записей: ${total}`,
  ];
  if (unknown.length) {
    summaryLines.push(`Колонки без соответствия: ${unknown.map(({ column, source }) => `${column} (${source})`).join(', ')}`);
  }
  summaryLines.push(`Уникальных контактов: ${unique}`, `Отбраковано значений: ${rejected}, записей без телефона и почты: ${withoutKey}`);
  return { data, lines: summaryLines, summaryLines };
}

export function saveReports(out, { data, lines }) {
  const textPath = join(out, 'report.txt');
  const jsonPath = join(out, 'report.json');
  writeFileSync(textPath, lines.join('\n') + '\n');
  writeFileSync(jsonPath, JSON.stringify(data, null, 2) + '\n');
  console.log(`Отчёт: ${displayPath(textPath)}`);
  console.log(`Отчёт для программ: ${displayPath(jsonPath)}`);
}
