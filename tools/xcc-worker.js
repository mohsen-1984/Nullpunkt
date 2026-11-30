/* Runs XCC programs for tools/gen-expect.js in a worker thread, so a program that never ends can be stopped after
 * the time limit (C.CMP.01: 5 s, like gcc and the page). Message in: { wasm, stdin, args, files }; out: { stdout,
 * stderr, exitCode, trap }. */
'use strict';
const { parentPort } = require('worker_threads');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const WasiShimFactory = require(path.join(root, 'lib/WasiShim.js'));
const CRunner = require(path.join(root, 'lib/CRunner.js'));
const bundleFile = fs.readdirSync(path.join(root, 'vendor/wcc')).find(f => /^wcc_.*\.js$/.test(f));
const engine = CRunner.engineFactory(WasiShimFactory, require(path.join(root, 'vendor/wcc', bundleFile)));

parentPort.on('message', async m => {
    let stdout = '', stderr = '';
    const r = await engine.run(m.wasm, { stdin: m.stdin || '', args: m.args, files: m.files,
        onOutput: (t, isErr) => { if (isErr) stderr += t; else stdout += t; } });
    parentPort.postMessage({ stdout, stderr, exitCode: r.exitCode, trap: r.trap || null });
});
