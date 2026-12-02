import { isAbsolute, relative, resolve, sep } from 'node:path';
import files from './src/files.js';
import contacts from './src/contacts.js';

const commands = { files, contacts };

export function run({ command, directory, out }) {
  const subpath = relative(resolve(directory), resolve(out));
  if (!isAbsolute(subpath) && subpath !== '..' && !subpath.startsWith('..' + sep)) {
    throw new Error('Для результата укажите папку за пределами исходной папки.');
  }
  return commands[command](directory, out);
}
