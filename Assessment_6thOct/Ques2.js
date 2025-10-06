const fs=require("fs")
fs.writeFileSync("message.txt","Node.js File System Working!")

const data=fs.readFileSync("message.txt","utf-8")
console.log("Sucessful")