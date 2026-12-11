import { writeFile, rm } from 'node:fs/promises';
const mode = process.argv[2];
if (mode !== 'on' && mode !== 'off') throw new Error('Use on or off');
const file = new URL('../.lab-error', import.meta.url);
if (mode === 'on') await writeFile(file, 'enabled');
else await rm(file, { force: true });
console.log(`Artificial course error: ${mode}`);
