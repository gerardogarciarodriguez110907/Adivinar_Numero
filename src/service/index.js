import app from "../app.js";
import "dotenv/config";



const PORT = process.env.PORT


app.listen(PORT, () => { // configuramos el puerto en el que se ejecutara nuestro servidor
 console.log(`El servidor inicio en el puerto ${PORT}`); // mostramos un mensaje en consola para indicar que el servidor esta corriendo
})
