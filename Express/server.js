            let express = require("express");
            const app = express();
            const fs = require('fs');
            const cors = require('cors');
            app.use(express.urlencoded({extended:true}))
            app.use(express.json())
            app.use(cors())


    // app.get("/products",(req,res)=>{
    //     var data=fs.readFileSync('data.txt')
    //     data2=JSON.parse(data);
    //     if(req.query.q){
    //         data2=data2.filter((d)=>d.title.toLowerCase().includes(req.query.q))
    //     }
    //     res.send(data2)
    // })   

app.get("/app", (req,res)=>{
    var data= fs.readFileSync('data.txt')
    data1 = JSON.parse(data);
    // console.log(data1)
    res.send(data1 )    
});

// app.put('/app/:id', (req,res)=>{
//     var data=JSON.parse(fs.readFileSync('data.txt'))
//     const id=req.params.id
//     var idx=data.findIndex(i=>i.id==id)
//     data[idx].title=req.body.title
//     fs.writeFileSync('data.txt',JSON.stringify(data))
//     res.json(data[idx]);
// })

// app.post('/app1',(req,res)=>{
//     var data=JSON.parse(fs.readFileSync('data.txt'))
//     newD=req.body
//     data.push(newD)
//     console.log(data)
//     fs.writeFileSync('data.txt',JSON.stringify(data))
//     res.redirect('/app')
// })

app.delete('/app1/:id',(req,res)=>{
    var data=JSON.parse(fs.readFileSync('data.txt'))
    const id=req.params.id
    var idx=data.findIndex(i=>i.id==id)
    data.splice(idx,1)
    console.log(data)
    fs.writeFileSync('data.txt',JSON.stringify(data))
    res.redirect('/app1')
} )


app.listen(3000)