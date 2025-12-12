const express = require("express")
const router = express.Router()
const path = require("path")
const { getAllStudents, addStudent, deleteStudent, updateStudent, getSingleStudent } = require("../controllers/student.controller")
const upload = require("../middlewares/fileUpload.middleware")

router.get("/", getAllStudents)
router.post("/", upload.single("photo"), addStudent)
router.delete('/delete/:id', deleteStudent)
router.put("/update/:id", updateStudent)
router.get("/:id", getSingleStudent)

module.exports = router