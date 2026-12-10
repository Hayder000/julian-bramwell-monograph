import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve(process.cwd(), 'out');

function flattenSegmentDir(routeDir, segmentDirName) {
  const segmentRoot = path.join(routeDir, segmentDirName);
  const stack = [{ current: segmentRoot, parts: [segmentDirName] }];

  while (stack.length > 0) {
    const entry = stack.pop();
    if (!entry) continue;

    for (const child of fs.readdirSync(entry.current, { withFileTypes: true })) {
      const fullPath = path.join(entry.current, child.name);
      if (child.isDirectory()) {
        stack.push({ current: fullPath, parts: [...entry.parts, child.name] });
      } else if (child.isFile() && child.name.endsWith('.txt')) {
        const flatName = [...entry.parts, child.name].join('.');
        fs.copyFileSync(fullPath, path.join(routeDir, flatName));
      }
    }
  }
}

function walkOutDirectory(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('__next.')) {
      flattenSegmentDir(dir, entry.name);
    } else {
      walkOutDirectory(path.join(dir, entry.name));
    }
  }
}

if (fs.existsSync(OUT_DIR)) {
  walkOutDirectory(OUT_DIR);
}
