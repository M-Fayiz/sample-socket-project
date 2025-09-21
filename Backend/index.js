import  express  from "express";
import cors from 'cors'
import {createServer} from 'http'
import { Server } from "socket.io";
import { Socket } from "dgram";

const app=express()
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST"],
  credentials: true
}));
const server=createServer(app)
const io=new Server (server,{
    cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true
  }
})


io.on('connection',(socket)=>{
    console.log('New Client Connected')
    socket.on('message',(message)=>{
        console.log('msg :',message)

        io.emit('message',message)
    })

    socket.on('disconnect',()=>{
        console.log('connection disconnected')
    })
})

server.listen(3000,()=>{
    console.log('✅ Running ...')
})

