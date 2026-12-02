export function mergeContacts(records) {
  const people = new Map();
  let withoutKey = 0;
  for (const record of records) {
    const key = record.phone || record.email;
    if (!key) {
      withoutKey++;
      continue;
    }
    const person = people.get(key) ?? { name: '', phone: '', email: '', sources: new Set() };
    person.name ||= record.name;
    person.phone ||= record.phone;
    person.email ||= record.email;
    person.sources.add(record.source);
    people.set(key, person);
  }
  return { people: [...people.values()], withoutKey };
}
