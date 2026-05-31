const express=require("express");
const app=express();

const mongoose=require("mongoose");
const path=require("path");
app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));

app.use(express.urlencoded({extended:true}));
const methodOverride=require("method-override");
app.use(methodOverride("_method"));

const Chat=require("./models/chat.js");

main().then(()=>{
  console.log("connection successfull");
}).catch((err)=>{
  console.log(err);
})
async function main(){
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}


app.get("/",(req,res)=>{
  res.send("root is working");
})

//Index Route
app.get("/chats",async (req,res)=>{
  let chats=await Chat.find();
  res.render("index",{chats});
});

app.get("/chats/new",(req,res)=>{
  res.render("new");
});

app.post("/chats",(req,res)=>{
  let {from,to,message}=req.body;
  let newChat=new Chat({
    from:from,
    to:to,
    message:message,
    created_at:new Date()
  });
  newChat.save().then((res)=>{
    console.log("chat was saved");
  }).catch((err)=>{
    console.log(err);
  })
  res.redirect("/chats");
});

//edit route
app.get("/chats/:id/edit",async (req,res)=>{
  let {id}=req.params;
  let chat=await Chat.findById(id);
  res.render("edit",{chat});
})
//update
app.put("/chats/:id",async (req,res)=>{
  let {id}=req.params;
  let {message:newMsg}=req.body;

  let updatedChat=await Chat.findByIdAndUpdate(id,{message:newMsg},{runValidators:true,new:true});

  console.log(updatedChat);
  res.redirect("/chats");
});

//Destroy Route
app.delete("/chats/:id",async (req,res)=>{
  let {id}=req.params;
  let deletedChat=await Chat.findByIdAndDelete(id);
  console.log(deletedChat);
  res.redirect("/chats");
});

app.listen(8080,()=>{
  console.log("server is running on port 8080");
});