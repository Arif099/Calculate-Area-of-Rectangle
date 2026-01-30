// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

function findArea(width, height) {
  return width * height;
}

const widthInput = parseFloat(prompt('Rectangle Width (cm): '));
const heightInput = parseFloat(prompt('Rectangle Height (cm): '));

const area = findArea(widthInput, heightInput);

console.log(
  `A rectangle with width ${widthInput}cm and height ${heightInput}cm has an area of ${area}cm².`
);
