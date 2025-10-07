import { config } from 'dotenv'
config()

export const DB_TYPE = process.env.DB_TYPE || 'mongo'
export const MONGODB_URI = process.env.MONGODB_URI
export const MYSQL_URI = process.env.MYSQL_URI
export const PORT = process.env.PORT || 3000


/*
src/config.js
Qué contiene: lee variables de entorno (DB_TYPE, MONGODB_URI, MYSQL_URI).
Por qué existe: para configurar la app sin cambiar código (por ejemplo, elegir Mongo o MySQL).
Qué hace: expone esos valores al resto del código.
*/