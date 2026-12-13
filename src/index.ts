import express from "express"
import { seq } from "./config/db"
import router from "./routes/index"
import fileUpload from "express-fileupload"

const app = express()

app.use(express.json())
app.use(fileUpload({}))
app.use('/uploads', express.static('uploads'))

const PORT = 3000

app.use('/api', router)

seq.authenticate()
    .then(()=>console.log('БДшка успешно подключена'))
    .catch((error)=>console.log('Ошибка подключения к БД: ', error))
seq.sync({alter: true,})
    .then((result)=>console.log('БДшка успешно синхронизирована'))

app.listen(PORT, ()=>{
    console.log("Сервер работает ура! Порт: ", PORT)
})