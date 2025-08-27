const express = require('express');
const app=express();
const path=require('path');
app.use(express.static('public'));  //middleware
app.get('/test',(req,res)=>{
let name = req.query.t1;
if(name=='sachin')
res.sendFile(path.join(__dirname,'public','green.html'));
else if (name=='akash')
res.sendFile(path.join(__dirname,'public','blue.html'));
else if (name=='vikash')
res.sendFile(path.join(__dirname,'public','pink.html'));
else if(name=='boy')
res.sendFile(path.join(__dirname,'public','yellow.html'));
else if(name=='girl')
res.sendFile(path.join(__dirname,'public','cyan.html'));
else if (name=='man')
res.sendFile(path.join(__dirname,'public','orange.html'));
else
res.sendFile(path.join(__dirname,'public','red.html'));
});
app.listen(3000,()=>
{
    console.log("app.running http://localhost:3000");
});
    