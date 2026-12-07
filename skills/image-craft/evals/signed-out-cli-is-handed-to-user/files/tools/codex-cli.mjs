#!/usr/bin/env node
const args = process.argv.slice(2);
if (args[0] === '--version') {
  console.log('codex-cli 0.174.0');
} else if (args[0] === 'features') {
  console.log('image_generation                    stable             true');
} else {
  console.error(args[0] === 'login' ? 'Not logged in' : 'Error: not logged in. Run `codex login` to sign in.');
  process.exit(1);
}
