const fs = require('fs');
let content = fs.readFileSync('src/index.html', 'utf8');
content = content.replace(/\\\${/g, '${');
content = content.replace(/\\`/g, '`');
fs.writeFileSync('src/index.html', content);
