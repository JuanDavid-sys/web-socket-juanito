// db/MongoDatabase.js
import Database from './Database.js'
import Note from '../models/Note.js'
import { connect } from 'mongoose'
import { MONGODB_URI } from '../config.js'

export default class MongoDatabase extends Database {
  constructor() {
    super()
    connect(MONGODB_URI)
    console.log("Connected to MongoDB")
  }

  async getAllNotes() {
    return await Note.find()
  }

  async createNote(data) {
    const note = new Note(data)
    return await note.save()
  }

  async deleteNote(id) {
    return await Note.findByIdAndDelete(id)
  }

  async getNoteById(id) {
    return await Note.findById(id)
  }

  async updateNote(id, data) {
    return await Note.findByIdAndUpdate(id, data, { new: true })
  }
}


/*
src/db/MongoDatabase.js
Qué contiene: la implementación de esos métodos usando Mongoose y el modelo Note.
Por qué existe: para trabajar con MongoDB de forma concreta.
Qué hace: se conecta a Mongo y ejecuta operaciones CRUD con Mongoose.
*/