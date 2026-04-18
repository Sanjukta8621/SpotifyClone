const musicModel=require("../models/music.model")
const albumModel=require("../models/album.model")
const {uploadFile} = require("../Services/storage.services")
const jwt = require("jsonwebtoken")
const cookieParser= require("cookie-parser")

async function createMusic(req, res) {

    const token = req.cookies.token
//if no token then user not registered!!
    if(!token) {
        return res.status(401).json({
            message : "Unauthorized ! No user found!!"
        })
    }


    try {
//if token found then verify        
        const decoded=jwt.verify(token, process.env.JWT_SECRET)

        // console.log(decoded)

//after verifying check if the user is an artist , if not the give the forbidden error 403       
        if (decoded.role!="artist") {
            return res.status(403).json({
                message: "You dont have access to create music!!"
            })
        }


    const {tittle}= req.body
    const file= req.file

    const result = await uploadFile(file.buffer.toString('base64'))

    const music= await musicModel.create({
        uri : result.url,
        tittle,
        artist: decoded.id,
    })

    res.status(201).json({
        message: "Music created!",
        music: {
            id: music._id,
            uri:music.uri,
            tittle: music.tittle,
            artist: music.artist
        }

    })
    } 
    catch (error) {
        console.log(error)
        return res.status(401).json({
            message: error
        })
    }

    
}

async function createAlbum(req,res) {

    const token= req.cookies.token

    if(!token) {
        return res.status(401).json({
            message: "Unauthorized!"
        })
    }

    try {
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        
        if (decoded.role!="artist") {
            return res.status(403).json({
                message: "You dont have access to create music!!"
            })
        }

        const {tittle, musics} = req.body

        const album = await albumModel.create({
            tittle,
            artist: decoded.id,
            music: musics,
        })

        res.status(201).json({
            message: "Album created successfully!!",
            album: {
                id: album._id,
                tittle: album.tittle,
                artist:album.artist,
                music: album.music
            }
        })



    } catch (error) {
        return res.status(401).json({
        message: "Error!!"
        })
    }



}




module.exports = {createMusic, createAlbum}