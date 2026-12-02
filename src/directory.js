import { readdirSync, statSync } from 'node:fs';
import { extname, join, relative, sep } from 'node:path';

export function listFiles(directory) {
  const paths = readdirSync(directory, { withFileTypes: true, recursive: true })
    .filter(entry => entry.isFile())
    .map(entry => relative(directory, join(entry.parentPath, entry.name)).split(sep).join('/'))
    .sort();
  return paths.map(relativePath => {
    const path = join(directory, relativePath);
    const name = relativePath.split('/').at(-1);
    return { path, name, relativePath, extension: extname(name).toLowerCase(), size: statSync(path).size };
  });
}
