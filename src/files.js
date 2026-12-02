import { listFiles } from './directory.js';
import { classify, summarize } from './classify.js';

export default function runFiles(directory) {
  const files = listFiles(directory).map(classify);
  const stats = summarize(files);
  console.log(`Файлов найдено: ${stats.total}`);
  console.log(`Табличных документов: ${stats.tables}, текстовых: ${stats.texts}, непарсимых: ${stats.unreadable}`);
  console.log(`Документов: ${stats.documents}, требуют ручного разбора: ${stats.manual}, посторонних: ${stats.other}`);
}
