const express=require("express")
const router=express.Router()
const product=require("../controller/productcontroller")
const admin=require("../middleware/authmiddle")


router.post("/add",admin,product.add)
router.get("/getall",product.getall)
router.get("/get/:name",product.get)
router.put("/edit/:name",admin,product.edit)
router.delete("/delete/:name",admin,product.delet)

module.exports=router

