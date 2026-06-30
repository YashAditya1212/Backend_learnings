import express from 'express'
// This is new way but it is module type not common js. 
// So you need to add a type: "module" in package.json

const app=express();
const port=3000;

app.get("/api/jokes", (req,res)=>{
    const jokes=[{"joke1":"hello"}, {"jokje2":"hi"}];
    res.send(jokes);
});
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})