const tableExtensions = new Set(['.csv', '.json']);
const textExtensions = new Set(['', '.txt', '.md']);
const manualExtensions = new Set(['.pdf', '.jpg', '.jpeg', '.xlsx']);
const systemNames = new Set(['.ds_store', 'thumbs.db', 'desktop.ini']);

function getType(extension) {
  if (tableExtensions.has(extension)) return 'табличный документ';
  if (textExtensions.has(extension)) return 'текстовый документ';
  return 'непарсимый';
}

export function classify(file) {
  const type = getType(file.extension);
  let status = 'документ';
  if (systemNames.has(file.name.toLowerCase()) || file.size === 0) {
    status = 'постороннее';
  } else if (type === 'непарсимый') {
    status = manualExtensions.has(file.extension) ? 'требует ручного разбора' : 'постороннее';
  }
  return { ...file, type, status };
}

export function summarize(files) {
  const count = (field, value) => files.filter(file => file[field] === value).length;
  return {
    total: files.length,
    tables: count('type', 'табличный документ'),
    texts: count('type', 'текстовый документ'),
    unreadable: count('type', 'непарсимый'),
    documents: count('status', 'документ'),
    manual: count('status', 'требует ручного разбора'),
    other: count('status', 'постороннее'),
  };
}
