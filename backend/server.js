import app from "./app.js";
import connectionDB from "./db/connection.db.js";
import dotenv from "dotenv"

dotenv.config({
    path:'./.env'
})

const port = process.env.PORT || 3000

connectionDB().then(
    () =>{
        app.listen(port , ()=>{
            console.log(`app is running at http://localhost:${port}`)
        })
    }
).catch((err)=>{
    console.log('MongoDb connection error',err);
    process.exit(1);
})