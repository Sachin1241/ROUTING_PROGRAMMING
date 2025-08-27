const express =require('express');
const app = express();
app.get('test',(req,res)=>{
 let p =req.query.t1;
 //let q =req.query.t2;
 res.send(`hell0 ${p} how are you live it ${q}`) 
});
app.listen(3000,()=>
{
    console.log("app running http://localhost:3000 ");
});