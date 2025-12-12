const path  = require("path")
const multer = require('multer')
const { v4: uuidv4 } = require("uuid");
// multer file storing options
const storage = multer.diskStorage({
    limits:5,
    destination: function (req, file, cb) {
        cb(null,"./public/temp")
    },
    filename: function (req, file, cb) {
        let uploadFileName = uuidv4() + path.extname(file.originalname)
        cb(null,uploadFileName)
    }
})

const upload = multer({ storage: storage })

module.exports = upload