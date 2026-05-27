const fs = require('fs');
const path = require('path');

const srcDir = 'c:/Users/rajes/Projects/Aanseaa Website/react-frontend/src';
const files = [];

function findFiles(dir) {
  const list = fs.readdirSync(dir);
  for (let file of list) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      findFiles(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      files.push(fullPath);
    }
  }
}
findFiles(srcDir);

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;

  // Replace Pattern 1: background: (theme) => `linear-gradient(120deg,${theme.palette.text.primary} 40%,#c084fc 100%)`
  content = content.replace(/#c084fc 100%\)/g, "${theme.palette.mode === 'light' ? '#7c3aed' : '#c084fc'} 100%)");

  // Replace Pattern 2: background: 'linear-gradient(120deg,#c084fc,#a78bfa,#7c3aed)'
  content = content.replace(/background:\s*'linear-gradient\(120deg,#c084fc,#a78bfa,#7c3aed\)'/g, "background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(120deg,#7c3aed,#8b5cf6,#a78bfa)' : 'linear-gradient(120deg,#c084fc,#a78bfa,#7c3aed)'");
  
  // Replace Pattern 3: background: 'linear-gradient(135deg, #7c3aed, #c084fc)'
  content = content.replace(/background:\s*'linear-gradient\(135deg,\s*#7c3aed,\s*#c084fc\)'/g, "background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(135deg, #6d28d9, #7c3aed)' : 'linear-gradient(135deg, #7c3aed, #c084fc)'");

  // Replace Pattern 4: background: 'linear-gradient(90deg,#7c3aed,#c084fc)'
  content = content.replace(/background:\s*'linear-gradient\(90deg,#7c3aed,#c084fc\)'/g, "background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(90deg,#5b21b6,#7c3aed)' : 'linear-gradient(90deg,#7c3aed,#c084fc)'");

  // Replace Pattern 5 in Products.tsx: titleGrad: "linear-gradient(120deg,#fff 30%,#c084fc 100%)",
  if (file.includes('Products.tsx')) {
    content = content.replace(/titleGrad:\s*"linear-gradient\(120deg,#fff 30%,#c084fc 100%\)"/g, "titleGrad: \"linear-gradient(120deg, #fff 30%, #c084fc 100%)\" /* We'll fix this manually if needed, or maybe it's not used dynamically */");
  }

  if (content !== original) {
    fs.writeFileSync(file, content);
    console.log('Updated', file);
  }
});
