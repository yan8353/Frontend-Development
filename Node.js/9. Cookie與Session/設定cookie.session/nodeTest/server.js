const Koa =require("koa") // Koa為構造函數
const views = require("koa-views");
const Router = require("koa-router"); //當前語法
const nunjucks = require("nunjucks");
const session = require("koa-session");

const app = new Koa(); //創建koa應用
const router = new Router();
app.keys = ["123456"]
app.use(session({
    maxAge:10 * 1000
},app))


// 引入模板引擎
// 兩個參數分別為:模板路徑+模板配置
app.use(views(__dirname + "/views",{
    map:{html:"nunjucks"}
}))


router.get("/",async ctx => { 
    //Cookie 是以明文的方式儲存在用戶端（瀏覽器）中
    ctx.cookies.set("user","admin");    
    ctx.body = "cookie"

})

//獲取cookie
router.get("/test", async ctx => {
    let count = ctx.cookies.get("count");
    if (count > 0) { //判斷是否有cookie
         ++count ;
        ctx.cookies.set("count", count,{
            maxAge:2000 //設定cookie過期時間為2秒
        }); //重新設定+1值
    } else {
        count = 1;
        ctx.cookies.set("count", 1);
    }

    ctx.body = count;
});

//設定session
router.get("/session", async ctx => {
    ctx.session.user = "admin";
    ctx.body = "set session"
})

//獲取session，並將內容顯示在頁面
// 取得session，並將內容顯示在頁面
router.get("/session_test", async ctx => {
    if (ctx.session.count > 0) { //是否有session
        ++ctx.session.count;     //自+1
    } else {
        ctx.session.count = 1;  //設定為0
    }
    ctx.body = ctx.session.count;
})

    

app.use(router.routes());

//設定監聽端口
app.listen(3000, () => {
    console.log("server  is running");
})
