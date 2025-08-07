// DIRECT METHOD

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import imageData from './imageData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const headers = Object.keys(imageData[0]);


const csvData = [headers.join(',')];
imageData.forEach(row => {
  const values = headers.map(header => row[header]);
  csvData.push(values.join(','));
});

const csvContent = csvData.join('\n');

const filePath = path.join(__dirname, 'data.csv');
fs.writeFileSync(filePath, csvContent);
console.log(`CSV file created successfully at ${filePath}! [DIRECT]`);
