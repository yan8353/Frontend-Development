// http 創建服務器
// 實務中不使用
const http = require("http");

const server = http.createServer((req,res) => {
    res.end("hello world");
});


server.listen(3000, () => {
    console.log("server is running");
});