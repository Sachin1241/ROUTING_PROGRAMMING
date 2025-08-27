 const express=require('express');
 const app = express();
 app.use=(express.json());
 //.use(express.static('public'));
 app.post('/add',(req,res)=>{
 let{ num1, num2 } =req.body;
 let c =num1+num2;
 console.log (`addition succesfully`,c);
 res.send(`adition ${JSON.stringify(c)}`)
 });
 app.listen(2000,()=>
 {
    console.log("app running http://localhost:2000");
 });

