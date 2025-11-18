// const { add , sub , mul} = require("./math");

// import { add, mul, sub } from "./math.js";

// console.log(add(10 , 20));
// console.log(sub(40 , 20));
// console.log(mul(10 , 20));

// console.log(add(10 , 20));
// console.log(sub(40 , 20));
// console.log(mul(10 , 20));


const fs = require("fs");

fs.writeFileSync("copyFile.txt", "Hello World !!!");
fs.writeFileSync("copyFile.txt" , "Hiii");

const res = fs.readFileSync("copyFile.txt" , "utf-8");
console.log(res);

fs.writeFileSync("mainFile.txt" , "Kem Chooo !!");

fs.copyFileSync("mainFile.txt" , "copyFile.txt");

fs.mkdirSync("./src" , { recursive :true })
fs.unlinkSync("copyFile.txt");

const os = require("os");

const core = os.cpus();
console.log(core.length);