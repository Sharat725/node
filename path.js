import path from "path";

let foldername = "project/index/demo.js";
const data = path.dirname(foldername);

console.log("--path:--");
console.log(data);

console.log("--filename and Extension");
console.log(path.basename(foldername));
console.log(path.extname(foldername));

console.log("--seperators");
console.log(path.sep);


console.log("--joins into a path");
console.log(path.join("project", "database", "file.js"));

console.log("--gives the name in last along with path");
console.log(path.resolve("home.html"));

console.log("--Check whether it is absolute path");
console.log(path.isAbsolute("/database/index.js"));

console.log("--string to Object ");
console.log(path.parse("/home/desktop/node/abc.js"));

console.log("--Object to string");
console.log(
  path.format({
    root: "/",
    dir: "/home/desktop/node",
    base: "abc.js",
    ext: ".js",
    name: "abc",
  }),
);

console.log("--Correct path");
console.log(path.normalize('/home/\\desktop/node/abc.js'));