import express from "express"
 import "./db/connecion.js"
 import cors from "cors"
  import route from "./route/routes.js"
 const app=express();

 app.use(cors())
 app.use(express.json());

 app.use("/employee",route)
 app.listen(3000,()=>{
  console.log("server connected");
 })