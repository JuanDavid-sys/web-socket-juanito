const socket = io()

export const loadNotes = (callback) => {
    socket.on('server:loadnotes', callback)
}

export const saveNote = (title, description) => {
    socket.emit('client:newnote', {
        title,
        description
    } )
}

export const onNewNote = (appendNote) => {
    socket.on('server:newnote', appendNote)
}

export const deleteNote = id => {
    socket.emit('client:deletenote', id)
}

export const getNoteById = (id) => {
    socket.emit('client:getnote', id)
}

export const onSelected = (callback) => {
    socket.on('server:selectednote', callback)
}

export const updateNote = (id, title, description) => {
    socket.emit('client:updatenote', {
        _id: id,
        title,
        description
    })
}

/*
src/public/socket.js
Qué contiene: la conexión Socket.IO del cliente y helpers para emitir/escuchar eventos.
Por qué existe: para encapsular la comunicación en tiempo real desde el navegador.
Qué hace: envía “crear/borrar/editar/pedir nota” y escucha “cargar notas/nueva nota/nota seleccionada”.
*/