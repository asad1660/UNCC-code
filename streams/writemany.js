// const fs = require("node:fs/promises");
// (async () => {
//   const file = await fs.open("./test.txt", "w");
//   console.time("writeMany");
//   for (let i = 0; i < 1000000; i++) {
//     await file.write(`${i}`);
//   }
//   console.timeEnd("writeMany");
// })();

const fs = require("node:fs");
(async () => {
  fs.open("./test.txt", "w", (err, fd) => {
    console.time("writeMany");
    for (let i = 0; i < 100000000; i++) {
      fs.write(fd, ` ${i} `, () => {});
    }
  });

  console.timeEnd("writeMany");
})();
