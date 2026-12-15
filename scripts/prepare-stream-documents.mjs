import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const directory = path.resolve('public/assets/stream/chat');
const templates = JSON.parse(await readFile('source/stream-templates.json', 'utf8'));

for (const slug of templates) {
  const html = await readFile(path.join(directory, `${slug}.html`), 'utf8');
  await writeFile(path.join(directory, `${slug}.json`), JSON.stringify({ html }));
}
