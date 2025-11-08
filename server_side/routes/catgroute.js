const express=require("express")
const catg=require("../controller/catgcontroller")
// const { route } = require("./route")
const router=express.Router()
const admin=require("../middleware/authmiddle")

router.post("/addcatg",admin,catg.add)
router.get("/getall",admin,catg.getall)
router.get("/getbyid/:id",admin,catg.getcatg)
router.put("/edit/:id",admin,catg.editcatg)
router.delete("/delete/:id",admin,catg.deletecatg)

module.exports= router