// sockets.js
import db from './db/index.js'

export default (io) => {
  io.on('connection', (socket) => {

    const emitNotes = async () => {
      const notes = await db.getAllNotes()
      io.emit('server:loadnotes', notes)
    }

    emitNotes()

    socket.on('client:newnote', async (data) => {
      const newNote = await db.createNote(data)
      io.emit('server:newnote', newNote)
    })

    socket.on('client:deletenote', async (id) => {
      await db.deleteNote(id)
      emitNotes()
    })

    socket.on('client:getnote', async (id) => {
      const note = await db.getNoteById(id)
      socket.emit('server:selectednote', note)
    })

    socket.on('client:updatenote', async (updateNote) => {
      await db.updateNote(updateNote._id, { title: updateNote.title, description: updateNote.description })
      emitNotes()
    })

  })
}


/*
src/sockets.js
Qué contiene: los eventos de Socket.IO (conectar, crear nota, borrar, pedir una nota, actualizar).
Por qué existe: para manejar la comunicación en tiempo real entre cliente y servidor.
Qué hace: escucha eventos del cliente y responde (crea/busca/borra/actualiza en la base y notifica a los clientes). Nota: al pedir una nota, ahora responde solo al cliente que la pidió.
*/
