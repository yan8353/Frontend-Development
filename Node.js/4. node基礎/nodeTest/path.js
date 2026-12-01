//path模組 操作路徑
const path = require("path");

let domin = "https://tw.yahoo.com/"
let url = "docs";
let id = "22";

let result = path.join(domin,url,id);

console.log(result);