const fs = require("fs/promises");
const { Buffer } = require("buffer");

(async () => {
  const watcher = fs.watch("./command.txt");
  const commandFileHandler = await fs.open("./command.txt", "r");
  commandFileHandler.on("onChange", async () => {
    const size = (await commandFileHandler.stat()).size;
    const buffer = Buffer.alloc(size);
    const offset = 0;
    const position = 0;
    const length = buffer.byteLength;
    console.log(size);
    const content = await commandFileHandler.read(
      buffer,
      offset,
      length,
      position,
    );
    console.log("content", content);
  });
  for await (let event of watcher) {
    if (event.eventType === "change") {
      console.log("event", event);
      commandFileHandler.emit("onChange");
    }
  }
})();
