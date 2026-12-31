import { copyFileSync, existsSync } from 'node:fs';

const target = 'src/environments/environment.ts';
if (!existsSync(target)) {
  copyFileSync('src/environments/environment.example.ts', target);
  console.log(`Created ${target}. Add your API keys to it.`);
}
