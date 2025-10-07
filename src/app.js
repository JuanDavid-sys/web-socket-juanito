import expres from 'express'
import path from 'path'

const app = expres()

app.use(expres.static(path.join(__dirname, "public")))

export default app;

/*
c/app.js
Qué contiene: una app de Express que sirve archivos estáticos desde src/public.
Por qué existe: para entregar el HTML/JS/CSS al navegador sin tener que crear rutas manuales.
Qué hace: cuando visitas el servidor, te devuelve la UI (frontend) lista para usar.
*/ 