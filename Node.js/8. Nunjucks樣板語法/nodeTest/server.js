const Koa =require("koa") // Koa為構造函數
const views = require("koa-views");
const Router = require("koa-router"); //當前語法
const router = new Router();
const nunjucks = require("nunjucks");
const parser = require("koa-parser");
const app = new Koa(); //創建koa應用


// 引入模板引擎
// 兩個參數分別為:模板路徑+模板配置
app.use(views(__dirname + "/views",{
    map:{html:"nunjucks"}
}))


router.get("/",async ctx => {
    let = studenList = ["小明","小紅","小亮"] 
    await ctx.render("index",{
        title:"後台的資料",
        studenList,
        isLogin:true,
        username:"admin"
    });

})

router.get("/image", async ctx => {
    await ctx.render("images")
})

app.use(router.routes());

//設定監聽端口
app.listen(3000, () => {
    console.log("server  is running");
})
