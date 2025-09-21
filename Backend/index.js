import  express  from "express";
import cors from 'cors'
import {createServer} from 'http'
import { Server } from "socket.io";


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

// create new connection 
io.on('connection',(socket)=>{
    console.log('New Client Connected',socket.id)

    // Recieve a message from the client
    socket.on('send-message',(message,room)=>{
        console.log('msg :',message)
        if(!room){

            // send the message to client
            socket.broadcast.emit('recieve-message',message)
        }else {
            socket.to(room).emit('recive-message',message)
        }

    })
})

server.listen(3000,()=>{
    console.log('✅ Running ...')
})

