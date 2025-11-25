import express from "express"
import rutas from "./rutas/rutas.js"
import apiEmpleados from "./routes/apiEmpleados.js"
import{registroBD} from "./bd/bd.js"

async function conexionBD() {
    await registroBD()
}

const app= express()
conexionBD()
app.set('view engine','ejs')
app.use(express.urlencoded({extended:true}))
app.use(express.json({ limit: '1mb' }))
// Servir archivos estáticos desde /css (p. ej. /css/estilo.css) y /js
app.use('/css', express.static('css'))
app.use('/js', express.static('js'))
app.use("/api", apiEmpleados)
app.use("/",rutas)
app.use((req,res,next)=>{
    res.status(404).render("404")
})

const port=process.env.port || 3000
app.listen(port,function(){
    console.log("servidor en http://localhost:"+ port)
});