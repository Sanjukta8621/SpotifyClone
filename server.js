require("dotenv").config()
const app= require("./src/app")
const dbConnect= require("./src/database/dbConnect")

app.listen(3000, ()=> {
    console.log("Server is up at 3000")
})

dbConnect()

