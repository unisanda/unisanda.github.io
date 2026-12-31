/*
  Locks and unlocks the private page /mygames/.

  This repository is public, so the page's content is only ever committed
  encrypted, in mygames/content.json (AES-256-GCM, with a key made from the
  password by PBKDF2). Never commit the readable files, and never write what
  is on the page in a commit message, a pull request or a comment.

    MYGAMES_PASSWORD=… node scripts/mygames-lock.mjs unlock mygames-src
        writes the readable files to the folder mygames-src (ignored by git)
    MYGAMES_PASSWORD=… node scripts/mygames-lock.mjs lock mygames-src
        encrypts them again into mygames/content.json. A new password here
        becomes the page's password.

  The folder holds page.html and page.css, and pictures next to them:
  src="shot.webp" in page.html is packed inside the encrypted file.
  Texts in two languages:  <p data-en="…" data-ar="…"></p>
*/
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { webcrypto as crypto } from 'node:crypto';
import path from 'node:path';

const OUT = new URL('../mygames/content.json', import.meta.url);
const ROUNDS = 600000;
const TYPES = { '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
const b64 = (b) => Buffer.from(b).toString('base64');
const bytes = (s) => new Uint8Array(Buffer.from(s, 'base64'));

async function key(password, salt, rounds) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: rounds }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}

const [mode, dir] = process.argv.slice(2);
const password = process.env.MYGAMES_PASSWORD || '';
if (!['lock', 'unlock'].includes(mode) || !dir) throw new Error('usage: mygames-lock.mjs lock|unlock <folder>');
if (password.length < 14) throw new Error('MYGAMES_PASSWORD must have at least 14 characters: the encrypted file is public, so a short password can be guessed');

if (mode === 'lock') {
  const files = {};
  const html = await readFile(path.join(dir, 'page.html'), 'utf8');
  for (const [, name] of html.matchAll(/src="([^":]+)"/g)) {
    const type = TYPES[path.extname(name).toLowerCase()];
    if (!type) throw new Error('unknown picture type: ' + path.extname(name));
    files[name] = `data:${type};base64,` + b64(await readFile(path.join(dir, name)));
  }
  const plain = JSON.stringify({ html, css: await readFile(path.join(dir, 'page.css'), 'utf8'), files });
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await key(password, salt, ROUNDS), new TextEncoder().encode(plain));
  await writeFile(OUT, JSON.stringify({ rounds: ROUNDS, salt: b64(salt), iv: b64(iv), data: b64(data) }) + '\n');
  console.log('locked,', Math.round(data.byteLength / 1024), 'KB');
} else {
  const c = JSON.parse(await readFile(OUT, 'utf8'));
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(c.iv) }, await key(password, bytes(c.salt), c.rounds), bytes(c.data));
  const p = JSON.parse(new TextDecoder().decode(plain));
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'page.html'), p.html);
  await writeFile(path.join(dir, 'page.css'), p.css);
  for (const [name, uri] of Object.entries(p.files)) await writeFile(path.join(dir, path.basename(name)), bytes(uri.split(',')[1]));
  console.log('unlocked into', dir);
}
