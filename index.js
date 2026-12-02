import files from './src/files.js';
import contacts from './src/contacts.js';

const commands = { files, contacts };

export const run = ({ command, directory, out }) => commands[command](directory, out);
