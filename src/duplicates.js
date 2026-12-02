import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { extname } from 'node:path';

function normalizeName(name) {
  const lower = name.toLowerCase().replace(/^копия\s+/u, '');
  const extension = extname(lower);
  const stem = lower.slice(0, lower.length - extension.length);
  return stem.replace(/\s+\(\d+\)$/u, '') + extension;
}

export function groupDuplicates(files) {
  const byHash = new Map();
  const byName = new Map();
  const byPath = new Map(files.map(file => [file.relativePath, file]));
  const groups = new Set();
  let duplicates = 0;
  const rows = [...byPath.keys()].sort().map(path => {
    const file = byPath.get(path);
    const hash = createHash('sha256').update(readFileSync(file.path)).digest('hex');
    const name = normalizeName(file.name);
    const matches = [byHash.get(hash), byName.get(name)].filter(Boolean).sort();
    const original = matches[0] ?? '';
    if (original) {
      duplicates++;
      groups.add(original);
    } else {
      byName.set(name, path);
      byHash.set(hash, path);
    }
    return { ...file, hash, original: original ? byPath.get(original).path : '' };
  });
  return { rows, duplicates, groups: groups.size };
}
