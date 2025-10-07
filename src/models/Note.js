import { Schema, model } from "mongoose";

const scheme = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
    }
},{
    timestamps: true
})

export default model('Note', scheme)


/*
src/models/Note.js
Qué contiene: el modelo de nota para MongoDB.
Por qué existe: para manejar la base de datos MongoDB.
Qué hace: implementa el modelo de nota para MongoDB.
*/