// Preloaded into the build by scripts/build.js, including its worker processes.
// source-map 0.7.3 assumes it runs in a browser when `fetch` exists, which Node
// has provided since version 18, and then fails to load its own wasm file.
delete globalThis.fetch;
