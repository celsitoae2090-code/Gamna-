const fs = require('fs');
const files = ['components/Header.tsx', 'components/Footer.tsx'];
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  if (!content.includes("import Link from 'next/link';")) {
    content = content.replace(/(import .*;\n)(?!(?:import .*;\n))/, `$1import Link from 'next/link';\n`);
  }
  content = content.replace(/<a(\s+[^>]*?href="[^"]*"[^>]*?)>/g, '<Link$1>');
  content = content.replace(/<\/a>/g, '</Link>');
  fs.writeFileSync(file, content);
});
console.log('Fixed Links');
