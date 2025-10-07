// db/index.js
import { DB_TYPE } from '../config.js'
import MongoDatabase from './MongoDatabase.js'
import MySQLDatabase from './MySQLDatabase.js'

let db

if (DB_TYPE === 'mongo') {
  db = new MongoDatabase()
} else if (DB_TYPE === 'mysql') {
  db = new MySQLDatabase()
} else {
  throw new Error("Invalid DB_TYPE in config")
}

export default db


/*
src/db/index.js
Qué contiene: selecciona la implementación de base de datos según DB_TYPE (mongo o mysql).
Por qué existe: para que el resto del código use db sin importar qué motor hay debajo.
Qué hace: crea y exporta una instancia de MongoDatabase o MySQLDatabase.
*/