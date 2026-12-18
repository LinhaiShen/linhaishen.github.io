// Publish the audited, lockfile-pinned jQuery dependency. The historical
// asset URL is an alias for the same patched library, not an old version.
const fs = require('node:fs');
hexo.extend.generator.register('vendor-jquery', function () {
  const data = fs.readFileSync(require.resolve('jquery/dist/jquery.min.js'));
  return [
    { path: 'js/jquery.min.js', data },
    { path: 'js/jquery-3.4.1.min.js', data }
  ];
});
