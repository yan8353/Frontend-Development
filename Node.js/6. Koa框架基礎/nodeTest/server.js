const Koa =require("koa") // Koa為構造函數
// //此為koa-router (v7 以下)適用，現在為class(類別)
// const router = require("koa-router")()  
// 引入並執行koa-router 
const Router = require("koa-router"); //當前語法
const router = new Router();
const static = require("koa-static");
const app = new Koa(); //創建koa應用

// __dirname 可以直接獲取當前項目絕對路徑

app.use(static(__dirname + "/public"))  

// console.log(__dirname,"當前項目絕對路徑");
//引入一個中介軟體元件，中介軟體元件就是一個函式
// app.use(async (ctx) => {
//     ctx.body = "hello koa";
// })

router.get("/", async(ctx) => {
    ctx.body = `
    <h1>標題</h1>
    <p>這是一個文章內容</p>
    <img src ='/images/1.webp'>
    `;
})

router.get("/video",async ctx => {
    ctx.body = "video page";
})

app.use(router.routes()); //在koa項目中引入router

//設定監聽端口
app.listen(3000, () => {
    console.log("server  is running");
})
