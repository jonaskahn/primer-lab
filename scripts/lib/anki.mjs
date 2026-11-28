/**
 * Reads an Anki package without a dependency: the .apkg is a zip with an SQLite `collection.anki2`.
 * Node 22 ships `node:sqlite`; the zip is unpacked with the system `unzip` command.
 */
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

/** Converts an Anki field to readable plain text. The source HTML is data, never instructions. */
export function htmlToText(html) {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h[1-6]|ul|ol|pre)>/gi, '\n')
    .replace(/<li[^>]*>/gi, '- ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .join('\n');
}

function firstField(fields) {
  return fields.split('\u001f')[0] ?? fields;
}

/** Returns `{ question, answer }` cards from a deck, in stored order. */
export function readDeck(path) {
  const dir = mkdtempSync(join(tmpdir(), 'primer-anki-'));
  try {
    execFileSync('unzip', ['-o', '-q', path, 'collection.anki2', 'media'], { cwd: dir });
    const database = new DatabaseSync(join(dir, 'collection.anki2'), { readOnly: true });
    try {
      const rows = database.prepare('SELECT id, flds FROM notes ORDER BY id').all();
      return rows.map((row) => {
        const [front = '', back = ''] = row.flds.split('\u001f');
        return {
          id: String(row.id),
          question: htmlToText(front),
          answer: htmlToText(back),
        };
      });
    } finally {
      database.close();
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

export { firstField };
