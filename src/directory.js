import { readdirSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';

export function listFiles(directory) {
  return readdirSync(directory, { withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(({ name }) => {
      const path = join(directory, name);
      return { path, name, relativePath: name, extension: extname(name).toLowerCase(), size: statSync(path).size };
    });
}
