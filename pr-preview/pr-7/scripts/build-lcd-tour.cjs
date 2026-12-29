// node scripts/build-lcd-tour.cjs [path-to-node_modules]
// esbuild 0.28.2, react/react-dom 19.3.1, remotion/@remotion/player 4.0.552
const path = require('node:path');
const modules = path.resolve(process.argv[2] || 'node_modules');
require(path.join(modules,'esbuild')).buildSync({
  absWorkingDir: path.resolve(__dirname, '..'),
  entryPoints: ['scripts/lcd-tour.jsx'],
  nodePaths: [modules],
  bundle: true,
  minify: true,
  outfile: 'assets/projects/lcd-bitmap-ide/deck.js',
  define: {'process.env.NODE_ENV': '"production"'}
});
// Remove trailing spaces in generated player CSS.
const fs = require('node:fs');
const file = path.resolve(__dirname, '../assets/projects/lcd-bitmap-ide/deck.js');
fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace(/[ \t]+$/gm, ''));

