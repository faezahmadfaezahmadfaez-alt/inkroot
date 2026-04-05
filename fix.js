import fs from 'fs';
let content = fs.readFileSync('index.html', 'utf8');

// Replace \` with `
content = content.replace(/\\`/g, '`');

fs.writeFileSync('index.html', content);
console.log('Fixed index.html');
