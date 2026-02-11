const express = require("express")
const path = require("path")
const urlRoute = require("./routes/url")
const staticRoute = require("./routes/staticRouter")
const userRoute = require("./routes/user")
const getConnection = require("./connection")
const URL = require("./models/url")
const cookieParser = require("cookie-parser")
const {restrictToLoggedInUsers,checkAuth} = require("./middlewares/auth")
const app=express();

const PORT = 3000;

getConnection("mongodb://localhost:27017/short-url").then((res)=>{
    console.log("connected with MongoDB")
    for(const x in res)
        console.log(x)
})
.catch((err)=>{
    console.log("Can't connect to the MongoDB")
    console.log(err.message);
    for(const x in err)
        console.log(x)
})

app.set("view engine", "ejs");

app.set("views", path.resolve("./views"))

app.use(express.json()); 
app.use(express.urlencoded({extended: true}))
app.use(cookieParser());

app.use("/url", restrictToLoggedInUsers, urlRoute)

app.use("/",checkAuth, staticRoute);

app.use("/user", userRoute);
 
app.listen(PORT, ()=>{ console.log(`Server started at port: ${PORT}`)})