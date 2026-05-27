const { hexToSampColor, colorizeText } = require("../src/sampColorConverter");

console.log(hexToSampColor("#ffcc00"));
// Output: {FFCC00}

console.log(hexToSampColor("2563eb"));
// Output: {2563EB}

console.log(colorizeText("Welcome to the server!", "#22c55e"));
// Output: {22C55E}Welcome to the server!