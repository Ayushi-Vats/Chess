const express=require("express");
const socket= require("socket.io");
const http=require("http");
const {Chess}=require("chess.js");

const app=express();

const server=http.creaateServer(app);//connect http server and express server
const io=socket(server);

const chess=new Chess();//intialize the chess game
let players={};
let currentPlayer="W";//the current player iswhite

app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));

app.get("/", (req,res)=>{
    res.render("index");
});
