const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const {v4 :uuidv4} = require('uuid');
const methodoverride = require('method-override');
//middleware
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public/css")));
app.use(express.static(path.join(__dirname,"public/js")));
app.use(methodoverride('_method'));

//settings 
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

//Backend DATA
let posts = [
    {
        id :uuidv4(),
        username : "ujjwal",
        content : "Which CDAC center is best?"
    },
    {
        id :uuidv4(),
        username :"Ram",
        content : "ACTS is the best center in pune region"
    },
    {
        id:uuidv4(),
        username :"Krishna",
        content :"ACTS is the best. it is known for its placement!"
    },
];

//home route
app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
})
//create new post route
app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
})
//adding new post route 
app.post("/post",(req,res)=>{
    let {username,content} = req.body;
    let id = uuidv4();
    posts.push({id,username,content});
    res.redirect("/posts");
})
//show post route
app.get("/posts/:id",(req,res)=>{
    let {id} = req.params;
    let post = posts.find((p)=>id === p.id);
    res.render("show.ejs",{post});
})
//edit route
app.patch("/posts/:id",(req,res)=>{
 let{id} = req.params;
 let newcontent = req.body.content;
 let post = posts.find((p)=>id ===p.id);
 post.content = newcontent;
 res.redirect("/posts");
})
app.get("/posts/:id/edit",(req,res)=>{
    let {id} = req.params;
    let post = posts.find((p)=>id ===p.id);
    res.render("edit.ejs",{post});
})
//delete route
app.delete("/posts/:id",(req,res)=>{
    let {id }=req.params;
    posts = posts.filter((p)=>id !==p.id);
    res.redirect("/posts");
})
//start server
app.listen(port,()=>{
    console.log(`listening to port : ${port}`);
})