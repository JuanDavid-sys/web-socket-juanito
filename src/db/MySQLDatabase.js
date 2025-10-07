// db/MySQLDatabase.js
import Database from './Database.js'
import mysql from 'mysql2/promise'
import { MYSQL_URI } from '../config.js'

export default class MySQLDatabase extends Database {
  constructor() {
    super()
    this.init()
  }

  async init() {
    this.pool = await mysql.createPool(MYSQL_URI)
    console.log("Connected to MySQL")

    // Asegurar que la tabla exista
    await this.pool.query(`
      CREATE TABLE IF NOT EXISTS notes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)
  }

  async getAllNotes() {
    const [rows] = await this.pool.query("SELECT * FROM notes")
    return rows.map(r => ({ _id: r.id, title: r.title, description: r.description }))
  }

  async createNote(data) {
    const [result] = await this.pool.query(
      "INSERT INTO notes (title, description) VALUES (?, ?)",
      [data.title, data.description]
    )
    return { _id: result.insertId, ...data }
  }

  async deleteNote(id) {
    await this.pool.query("DELETE FROM notes WHERE id = ?", [id])
    return true
  }

  async getNoteById(id) {
    const [rows] = await this.pool.query("SELECT * FROM notes WHERE id = ?", [id])
    return rows.length ? { _id: rows[0].id, title: rows[0].title, description: rows[0].description } : null
  }

  async updateNote(id, data) {
    await this.pool.query("UPDATE notes SET title = ?, description = ? WHERE id = ?", [
      data.title, data.description, id
    ])
    return { _id: id, ...data }
  }
}



/*
src/db/MySQLDatabase.js
Qué contiene: la implementación usando mysql2/promise y un pool de conexiones.
Por qué existe: para poder usar MySQL como alternativa a Mongo.
Qué hace: crea la tabla si no existe y ejecuta operaciones CRUD en SQL.
*/