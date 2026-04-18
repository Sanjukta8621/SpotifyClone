const mongoose= require("mongoose")

const albumSchema= new mongoose.Schema({
   
    tittle: {
        type: String,
        require: true
    },

    music:[ {
        type: mongoose.Schema.Types.ObjectId,
        ref: "music"
    } ],

    artist: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        require: true
    }]

})

const albumModel= mongoose.model("album", albumSchema)

module.exports= albumModel