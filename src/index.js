import app from './app'
import {Server as websocketServer } from 'socket.io'
import http from 'http'
import sockets from './sockets'
import {PORT} from './config'

const server = http.createServer(app)
const httpServer = server.listen(PORT)
console.log('server is running in port', PORT)

const io = new websocketServer(httpServer)
sockets(io)

/* 
src/index.js
Qué contiene: crea el servidor HTTP, arranca en el puerto 3000, conecta Socket.IO y registra los eventos de sockets.
Por qué existe: es el punto de entrada de tu app; coordina Express + Socket.IO.
Qué hace: inicia todo y deja el servidor listo para recibir conexiones web y websockets.
*/