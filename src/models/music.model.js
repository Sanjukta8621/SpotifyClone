const mongoose= require("mongoose")

const musicSchema= new mongoose.Schema({

    uri: {
        type: String,
        require: true
    },

    tittle: {
        type: String,
        require: true
    },

    artist:{
       type: mongoose.Schema.Types.ObjectId,
       ref: "users",
       require: true
    }
})


const musicModel= mongoose.model("music",musicSchema)


module.exports= musicModel