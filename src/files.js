import { listFiles } from './directory.js';
import { classify, summarize } from './classify.js';
import { groupDuplicates } from './duplicates.js';

import { saveRegistry } from './registry.js';

export default function runFiles(directory, out) {
  const files = listFiles(directory).map(classify);
  const { rows, duplicates, groups } = groupDuplicates(files);
  const stats = summarize(files);
  console.log(`Файлов найдено: ${stats.total}`);
  console.log(`Табличных документов: ${stats.tables}, текстовых: ${stats.texts}, непарсимых: ${stats.unreadable}`);
  console.log(`Документов: ${stats.documents}, требуют ручного разбора: ${stats.manual}, посторонних: ${stats.other}`);
  console.log(`Дубликатов найдено: ${duplicates} в ${groups} группах`);
  console.log(`Реестр: ${saveRegistry(out, rows)}`);
}
