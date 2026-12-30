// Runs `ng build` on current Node versions as well as on Node 16.
// Angular 8's build tools predate two changes in newer Node versions:
//  - Node 17+ uses OpenSSL 3, which only allows webpack 4's MD4 hashing through
//    its legacy provider. Node 16 and older reject that flag.
//  - Node 18+ has a global `fetch`, see node-compat.js.
const { spawnSync } = require('child_process');
const path = require('path');

const legacyFlag = '--openssl-legacy-provider';
const preload = path.join(__dirname, 'node-compat.js').replace(/\\/g, '/');
const options = [process.env.NODE_OPTIONS, `--require "${preload}"`];
if (process.allowedNodeEnvironmentFlags.has(legacyFlag)) {
  options.push(legacyFlag);
}

const result = spawnSync(
  process.execPath,
  [require.resolve('@angular/cli/bin/ng'), 'build'].concat(process.argv.slice(2)),
  {
    stdio: 'inherit',
    env: Object.assign({}, process.env, {
      NODE_OPTIONS: options.filter(Boolean).join(' ')
    })
  }
);
if (result.error) {
  throw result.error;
}
process.exit(result.status === null ? 1 : result.status);
