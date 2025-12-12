const fs = require("fs")
const cloudinary = require("cloudinary").v2
require("dotenv").config()

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDNARY_API_KEY,
    api_secret: process.env.CLOUDNARY_SECRET_KEY
})

async function fileUploadOnCDN(filepath) {
    try {
        // cloudinary 
        if(!filepath) return console.log("filepath does not exits ")
        const results = await cloudinary.uploader.upload(filepath,{
            resource_type:"auto"
        })
        fs.unlinkSync(filepath)  // after upload file get deleted from system
        return results
    }
    catch (err) {
        console.log(err)
        fs.unlinkSync(filepath) // after upload file get deleted from system
        return console.log("file deleted : ",filepath)
    }
}

module.exports = fileUploadOnCDN