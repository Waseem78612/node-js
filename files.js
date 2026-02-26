const { readFileSync, writeFileSync } = require('fs');
const path = require('path');

// Define all file paths
const files = {
  first: path.join(__dirname, 'content', 'first.txt'),
  second: path.join(__dirname, 'content', 'second.txt'),
  result: path.join(__dirname, 'content', 'result-sync.txt')
};

// Read both files
let firstContent = readFileSync(files.first, 'utf8');
let secondContent = readFileSync(files.second, 'utf8');

console.log('Original First:', firstContent);
console.log('Original Second:', secondContent);

// UPDATE THE FILES:

// 1. Update first.txt - add timestamp
firstContent = firstContent + `\n[Updated on ${new Date().toLocaleString()}]`;
writeFileSync(files.first, firstContent);
console.log(' Updated first.txt');

// 2. Update second.txt - add timestamp  
secondContent = secondContent + `\n[Updated on ${new Date().toLocaleString()}]`;
writeFileSync(files.second, secondContent);
console.log('Updated second.txt');

// 3. Create/Update result file with combined content
const updatedContent = `First file said: ${firstContent}\nSecond file said: ${secondContent}\nMerged on ${new Date().toLocaleString()}`;
writeFileSync(files.result, updatedContent);
console.log(' Result written to:', files.result);

console.log('\n All files updated!');