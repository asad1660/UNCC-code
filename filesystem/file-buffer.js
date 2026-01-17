const { Buffer } = require("buffer");
const fs = require("fs");

const file = fs.readFileSync("./test.txt");
console.log("file encoded ", file); // response is in buffer

console.log("decode", file.toString("utf-8"));
