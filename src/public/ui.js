import { saveNote, deleteNote, getNoteById, updateNote } from './socket.js'

const noteList = document.querySelector('#notes')
const title = document.querySelector('#title')
const description = document.querySelector('#description')

let savedId = ''

const noteUI = note => {
    const div = document.createElement('div')
    div.innerHTML = `
        <div class="card card-body rounded-0 animate__animated animate__fadeInUp mb-2">
            <div class="d-flex justify-content-between">
                <h1 class="card-title h3">${note.title}</h1>
                <div>
                    <button class="btn btn-danger delete" data-id="${note._id}">delete</button>
                    <button class="btn btn-secondary update" data-id="${note._id}">update</button>
                </div>
            </div>
            <p>${note.description}</p>
        </div>
    `

    const btnDelete = div.querySelector('.delete')
    btnDelete.addEventListener('click', e => deleteNote(btnDelete.dataset.id))

    const btnUpdate = div.querySelector('.update')
    btnUpdate.addEventListener('click', e => getNoteById(btnUpdate.dataset.id))
    return div
}

export const renderNotes = notes => {
    noteList.innerHTML= ''
    notes.forEach(note => noteList.append(noteUI(note)));
}

export const fillform = note => {
    title.value = note.title
    description.value = note.description
    savedId = note._id
}

export const onHandleSubmit = (e) => {
    e.preventDefault()
    
    if (savedId) {
        updateNote(savedId, title.value, description.value)
    } else {
        saveNote(title.value, description.value)
    }

    savedId= ''
    title.value= ""
    description.value= ""
}

export const appendNote = note => {
    noteList.append(noteUI(note))
}


/*
src/public/ui.js
src/public/ui.js
Qué contiene: funciones para renderizar notas, manejar el formulario y llenar datos al editar.
Por qué existe: separa la lógica de UI del transporte de datos.
Qué hace: actualiza el DOM (lista de notas), maneja clicks y envía acciones al servidor.
*/