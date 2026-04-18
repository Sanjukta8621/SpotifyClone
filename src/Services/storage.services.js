const {ImageKit} = require("@imagekit/nodejs")

const ImagekitClient = new ImageKit({
    privateKey: process.env.IMAGEKIT_KEY
})

async function uploadFile(file) {
    const result = ImagekitClient.files.upload({
        file,
        fileName: "Music_" + Date.now(),
        folder: "spotify_Clone/Music"
    })

    return result;
}

module.exports= {uploadFile}