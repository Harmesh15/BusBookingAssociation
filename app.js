const express = require("express");
const db = require("./utils/de-connection");
const busRouter = require("./routes/busRoutes");
const userRouter = require("./routes/userRoutes")


// models
require("./models");

const app = express();
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Hello from server")
})

app.use("/user",userRouter);
app.use("/bus",busRouter);

db.sync().then(()=>{
   app.listen(3000,()=>{
    console.log("hello server is runnig");
});

}).catch((error)=>{
  console.log(error.message);
})



