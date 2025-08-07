//AVERAGE WITH BRACKETS

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import imageData from './imageData.js'

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const headers = Object.keys(imageData[0]);
const BRACKET_COUNT = 14; // Creates brackets of 5000 each (70000 / 5000 = 14)
const BRACKET_SIZE = 5000; // Each bracket covers a range of 5000

const res = imageData.map((img) => Object.values(img))
const output = res[0].map((_, colIndex) => res.map(row => row[colIndex]));

const result = output.map((column) => {
    const brackets = Array(BRACKET_COUNT).fill().map(() => []);
    
    column.forEach(value => {
        const bracketIndex = Math.min(Math.floor(value / BRACKET_SIZE), BRACKET_COUNT - 1);
        brackets[bracketIndex].push(value);
    });
    
    const averages = brackets.map(bracket => 
        bracket.length ? Math.round(bracket.reduce((a, b) => a + b, 0) / bracket.length) : null
    );
    
    // Map the averaged values back to their original positions
    return column.map(value => {
        const bracketIndex = Math.min(Math.floor(value / BRACKET_SIZE), BRACKET_COUNT - 1);
        return averages[bracketIndex] || value; // Use original value if bracket is empty
    });
});

const transpose = result[0].map((_, colIndex) => result.map(row => row[colIndex]));
const csvContent = transpose.join('\n');
const filePath = path.join(__dirname, 'data.csv');
fs.writeFileSync(filePath, csvContent);
console.log('CSV file created successfully! [AVERAGE with brackets for 0-70000 range]');