const express=require("express")
const router=express.Router()
const admin=require("../middleware/authmiddle")
const supplier=require("../controller/suppliercontroller")


router.post("/add",admin,supplier.add)
router.get("/getall",admin,supplier.getall)
router.get("/get/:id",admin,supplier.get)
router.put("/edit/:id",admin,supplier.edit)
router.delete("/delete/:id",admin,supplier.delet)

module.exports=router