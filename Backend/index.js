import  express  from "express";
import cors from 'cors'
import {createServer} from 'http'
import { Server } from "socket.io";
import { Socket } from "dgram";

const app=express()
const server=createServer(app)
const io=new Server (server)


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

