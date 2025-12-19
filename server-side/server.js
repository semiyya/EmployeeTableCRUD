var http=require('http')
const fs=require('fs')
const url=require( 'url')
const{MongoClient,ObjectId}=require("mongodb")
const queryString=require('querystring')
const { log } = require('console')
const client=new MongoClient('mongodb://127.0.0.1:27017/')//connected with mongodb
const server=http.createServer(async(req,res)=>{
    const db=client.db('EmployeeDataBase')//databese created
    const collection=db.collection("Details")//collection created
    let newurl=url.parse(req.url)
    console.log("requested url...",newurl);
    
    if(newurl.pathname=='/')
    {
        fs.readFile('../client-side/table.html',(error,data)=>{
            if(error)
            {
               res.writeHead(404,{'content-type':"text/html"})
                return res.end("page not found") 
            }
            res.writeHead(200,{'content-type':'text/html'})
            res.write(data)
            res.end()
        })
    }
     if(newurl.pathname=='/style.css')
    {
        fs.readFile('../client-side/style.css',(error,data)=>{
            if(error)
            {
               res.writeHead(404,{'content-type':"text/css"})
                return res.end("page not found") 
            }
            res.writeHead(200,{'content-type':'text/css'})
            res.write(data)
            res.end()
        })
    }
    if(newurl.pathname=='/form.html')
    {
        fs.readFile('../client-side/form.html',(error,data)=>{
            if(error)
            {
               res.writeHead(404,{'content-type':"text/html"})
                return res.end("page not found") 
            }
            res.writeHead(200,{'content-type':'text/html'})
            res.write(data)
            res.end()
        })
    }
    if(newurl.pathname=='/submit'&&req.method=='POST')//used to insert data into database
    {
        //if data=hello world or hello%20world or name=afsal&age=22
        let body=''
        req.on('data',(chunks)=>{//chunk1=he,chunk2=ll0%20,chunk3=world
            console.log(chunks);//bainaryobject
            
            body+=chunks.toString()//"name=afsal&age=22"
            // console.log(body);
            
        })
        req.on('end',async()=>{
            const formdata=queryString.parse(body)//use of querystring.convert the data into understandable javascript object.ie,{"name":"afsal",
            // "age":21}.also we can use map.
            collection.insertOne(formdata).then(()=>{
                console.log('success');
                
            })
        })
        res.writeHead(301,{location:'/table.html'})//redirect to table.html
        res.end()
    }




    if(newurl.pathname=='/getemployee'&&req.method=='GET')
    {
        const data=await collection.find().toArray();
            const jsondata=JSON.stringify(data)
        console.log(jsondata);
        res.writeHead(200,{'content-type':'text/json'})
        res.end(jsondata)
        
        }
        if(newurl.pathname=='/new.js')
       {
        fs.readFile('../client-side/new.js',(error,data)=>{
            if(error)
            {
               res.writeHead(404,{'content-type':"text/js"})
                return res.end("page not found") 
            }
            res.writeHead(200,{'content-type':'text/js'})
            res.write(data)
            res.end()
        })
    }
    if(newurl.pathname=='/update'&&req.method=='PUT')
    {
        let body=''
        req.on('data',(chunks)=>{
            body=chunks.toString()
            console.log(body);
            
        })
        req.on('end',async()=>{
            let data=JSON.parse(body)//the data is in a string(text)format.so we must convert into javascript object.
           // {"name":"anu","age":20}---->{name:"anu",age:20}.ie,data from API ,servers and localstorage comes as JSON string
           
            console.log(data);
            
            let _id=new ObjectId(data.id)//objectId is the database id
            let updateData={ //these are the updated data
                name:data.name,
                edestination:data.desi,
                esalary:data.salary,
                eexp:data.exp


            }
            await collection.updateOne({_id},{$set:updateData}).then(()=>{
                res.writeHead(200,{'content-type':'text/plain'})
                res.end("success")
            }).catch(()=>{
                res.writeHead(200,{'content-type':'text/plain'})
                res.end("fail")
            })
                
            
        })
    }
    if(newurl.pathname=='/delete'&&req.method=='DELETE')
    {
        let body=''
        req.on('data',(chunks)=>{
            body=chunks.toString()
            console.log(body);
            
        })
        req.on('end',()=>{
            let _id=new ObjectId(body)//during  feching the id is body.
            collection.deleteOne({_id}).then(()=>{
             res.writeHead(200,{"content-Type":'text/plain'});
             res.end("success")
            }).catch(()=>{
                res.writeHead(500,{"content-Type":'text/plain'})
                res.end("fail")
            })
            

        })
    }
  
})
const PORT=3003
server.listen(PORT,()=>{
    console.log(`server running http://localhost:${PORT}`)});
    
