const fs = require('fs');
const path = require('path');

// Create a file asynchronously with callback
fs.writeFile('example.txt', 'Hello World!', 'utf8', (err) => {
  if (err) {
    console.error('Error creating file:', err);
    return;
  }
  console.log('✅ File created successfully!');

  // Read the file asynchronously
  fs.readFile('example.txt', 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading file:', err);
      return;
    }
    console.log('📖 File content:', data);
  });
});