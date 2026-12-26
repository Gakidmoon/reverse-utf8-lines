const fs = require('node:fs');
const path = require('node:path');

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = fs.readdirSync(inputDir)[0];
const text = fs.readFileSync(path.join(inputDir, name), 'utf8');
const lines = text.split('\n');
if (lines[lines.length - 1] === '') lines.pop();
const answer = lines.map(line => Array.from(line).reverse().join('') + '\n').join('');
const outName = name.endsWith('.in') ? name.slice(0, -3) + '.out' : name + '.out';
fs.writeFileSync(path.join(outputDir, outName), answer);
