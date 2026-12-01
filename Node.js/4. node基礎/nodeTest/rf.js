//fs模組讀取文件 操作文件
const fs = require ("fs");

fs.readFile("test.txt",(err, data) => {
    if(err){
        console.log(err)
    }
    console.log(data.toString()) //data是buffer類型
})