import { listFiles } from './directory.js';
import { classify, summarize } from './classify.js';
import { groupDuplicates } from './duplicates.js';
import { saveRegistry } from './registry.js';
import { fileReport, saveReports } from './reports.js';

export default function runFiles(directory, out) {
  const files = listFiles(directory).map(classify);
  const { rows, duplicates } = groupDuplicates(files);
  const stats = summarize(files);
  const report = fileReport(rows, stats, duplicates);
  console.log(report.summaryLines.join('\n'));
  console.log(`Реестр: ${saveRegistry(out, rows)}`);
  saveReports(out, report);
}
