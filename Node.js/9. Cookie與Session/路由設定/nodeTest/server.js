const Koa =require("koa") // Koa為構造函數
const views = require("koa-views");
const Router = require("koa-router"); //當前語法
const nunjucks = require("nunjucks");
const session = require("koa-session");
const parser = require("koa-parser");

const app = new Koa(); //創建koa應用
const router = new Router();

app.use(parser());
app.keys = ["123456"]
app.use(session({
    maxAge: 30 * 1000
},app))


// 引入模板引擎
// 兩個參數分別為:模板路徑+模板配置
app.use(views(__dirname + "/views",{
    map:{html:"nunjucks"}
}))

//首頁:任何用戶皆可訪問
router.get("/", async ctx => { 
    await ctx.render("home.html")
})

//登入頁:任何用戶皆可訪問。 表單
router.get("/login", async ctx => { 
    await ctx.render("login.html")
})

//內容頁:只有登入成功後才能訪問
router.get("/list", async ctx => { 
    if(ctx.session.user){
        await ctx.render("list.html")        
    }else{
        ctx.redirect("/")
    }
})

//登出
router.get("/logout", async ctx => {
    ctx.session.user = "";
    ctx.redirect("/")
})


//處理請求的路由
router.post("/login", async ctx => {
    let username = ctx.request.body.username;
    let password = ctx.request.body.password;
    if(username === "admin" && password === "123456"){
        ctx.session.user = "admin"
        //重定向
        ctx.redirect("/list") 
    }else{
        ctx.redirect("/")
    }
})

    

app.use(router.routes());

//設定監聽端口
app.listen(3000, () => {
    console.log("server  is running");
})
