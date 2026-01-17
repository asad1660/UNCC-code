const { Buffer } = require("buffer");

const memoryContainer = Buffer.alloc(4);
//4bytes (32bits)
console.log(memoryContainer[0]);
memoryContainer.writeInt8("3f", 0);
memoryContainer.writeInt8(65, 1);
memoryContainer.writeInt8(-36, 2); //how to store negative value
console.log(memoryContainer);
console.log(memoryContainer.readInt8(2)); // how to show negative value

// if you flip the bits and + 1 you will see your number alternative

console.log(memoryContainer.toString("hex"));
