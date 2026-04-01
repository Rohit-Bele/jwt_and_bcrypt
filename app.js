import express, { urlencoded } from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


const app = express()


app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cookieParser())

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
    methods: ['GET','POST','DELETE','OPTIONS'],
    allowedHeaders: ['Content-type','Authorization']
  })
)
app.get('/',(req,res)=>
{
    res.cookie('name','Rohit')
    res.send("done")
})

app.get('/check',(req,res)=>
{
    console.log(req.cookies)
    res.send("checing for cookies")
})


app.get('/hash-password', async (req,res,next)=>
{
    const hash1 = await bcrypt.hash("Rohit@123", 10)
    console.log(hash1)
    res.send("password is hashed")
})

app.get('/hash-compare',async (req,res,next)=>
{
    const flag = await  bcrypt.compare("Rohit@123","$2b$10$PGMPjeRYRcsZePSMzSN5VuxIFxqXRtH3Q/ZxfF6kREXmsnjwXQlgu")
    console.log(flag)
res.send("comparison done ")
})


app.get('/generate-token',(req,res,next)=>
{
    const token = jwt.sign({email:"Rohit@gmail.com"},
        "secret"
    )
    res.cookie("Token",token)
    res.send("token generate successfully")
})


app.get('/read-token',(req,res,next)=>
{
    let decoded_User = jwt.verify(req.cookies.Token,"secret")
    res.send("read succssfully")
    console.log(decoded_User)
})

app.listen(3000,()=>  
{
 console.log('server is listening on port 3000')
})