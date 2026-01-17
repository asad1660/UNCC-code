// Binary: 01001000 01101001 00100001
// Hex:    48       69       21

const { Buffer, constants } = require("buffer");

// Create a buffer of 3 bytes
const buff = Buffer.alloc(3);

// Assign hex values directly (0x is the prefix for hex)
buff[0] = 0x48; // = 72 in decimal
buff[1] = 0x69; // = 105
buff[2] = 0x21; // = 33

console.log("Buffer:", buff); // <Buffer 48 69 21>
console.log("Hex string:", buff.toString("hex")); // 486921
console.log("UTF-8 string:", buff.toString()); // Hi!

const bff = Buffer.from([0x48, 0x69, 0x21]);
console.log(bff.toString("utf-16le"));

const bff2 = Buffer.from("486921", "hex");
console.log(bff2.toString());

const bff3 = Buffer.from("string", "utf-8");
console.log(bff3);
console.log(bff3.toString());
console.log(constants.MAX_LENGTH);
