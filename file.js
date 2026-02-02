const fs = require("fs");
// // fs.writeFileSync("./text.txt", "hello")
// // fs.writeFile("./test.txt", "Hello World", (err) => { });
// const result = fs.readFile("./contact.txt", "utf-8", (err, result) => {
//     if (err) console.log(err, "Error");
//     else
//         console.log(result);
// });

// // console.log(result  
fs.appendFileSync("./text.txt", `${Date.now()} Hey There\n`);
const result = fs.readFileSync("./text.txt", "utf-8");
fs.cpSync
console.log(result);