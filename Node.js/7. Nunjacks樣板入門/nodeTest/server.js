const Koa =require("koa") // Koa為構造函數
const views = require("koa-views");
const Router = require("koa-router"); //當前語法
const router = new Router();
const nunjucks = require("nunjucks");
const parser = require("koa-parser");
const app = new Koa(); //創建koa應用
app.use(parser()); //bodyParser
router.get("/",async ctx => {
    await ctx.render("index",{title:"首頁"});
})
//query只能接收get請求參數
router.get("/video",async ctx => {
    await ctx.render("index",{title:"影片"});
})

router.get("/login",async ctx => {
    let username = ctx.query.username;
    let password = ctx.query.password;
    await ctx.render("home",{
        username:username,
        password:password
    });
})

router.post("/login",async ctx => {
    let username = ctx.request.body.username;
    let password = ctx.request.body.password; 
    await ctx.render("home",{
        username:username,
        password:password
    });
})

// 引入模板引擎
// 兩個參數分別為:模板路徑+模板配置
app.use(views(__dirname + "/views",{
    map:{html:"nunjucks"}
}))



app.use(router.routes())

//設定監聽端口
app.listen(3000, () => {
    console.log("server  is running");
})
