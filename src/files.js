import { listFiles } from './directory.js';

export default function runFiles(directory) {
  const files = listFiles(directory);
  console.log(`Файлов найдено: ${files.length}`);
}
