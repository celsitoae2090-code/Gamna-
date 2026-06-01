const fs = require('fs');
const files = [
  'app/login/page.tsx',
  'app/register/page.tsx',
  'app/soporte/page.tsx',
  'components/Header.tsx',
  'app/terminos/page.tsx',
  'app/privacidad/page.tsx',
  'components/InfoPage.tsx'
];
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/ opacity="0\.\d+"/g, match => match.replace('opacity', 'fillOpacity'));
  content = content.replace(/strokeWidth="1\.5"/g, 'strokeWidth="1.8"');
  fs.writeFileSync(file, content);
});
console.log('Fixed SVGs');
