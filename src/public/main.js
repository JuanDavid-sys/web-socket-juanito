import {loadNotes, onNewNote, onSelected} from './socket.js'
import {onHandleSubmit, renderNotes, appendNote, fillform} from './ui.js'

onNewNote(appendNote)
loadNotes(renderNotes)
onSelected(fillform)

const noteForm = document.querySelector('#noteform')
noteForm.addEventListener('submit', onHandleSubmit)


/*
src/public/main.js
Qué contiene: el pegamento entre socket.js y ui.js.
Por qué existe: para inicializar la app del lado cliente de forma ordenada.
Qué hace: registra listeners, conecta el submit del formulario y arranca la carga de notas.
*/