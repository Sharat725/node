import fs from "fs";

process.nextTick(() => {
  console.log("Nexttick");
});

Promise.resolve().then(() => {
  console.log("promise");
});

setTimeout(() => {
  console.log("hi");
  process.nextTick(() => {
    console.log("inside settimeout Nexttick");
  });

  Promise.resolve().then(() => {
    console.log("inside settimeout promise");
  });
});

fs.readFile("xyz.txt", "utf-8", (err, data) => {
  if (err) {
    throw err;
  } else {
    console.log(data);
  }
});
setImmediate(() => {
  console.log("setImmediate");
  process.nextTick(() => {
    console.log("inside setimmediate Nexttick");
  });

  Promise.resolve().then(() => {
    console.log("inside setimmediate promise");
  });
});