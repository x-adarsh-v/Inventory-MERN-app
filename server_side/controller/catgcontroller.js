const json=require("express")
const category=require("../models/category")


const add=async(req,res)=>{
    const{id,categoryname,categorydescription}=req.body
    if(!id || !categoryname || !categorydescription){
        return res.json({message:"required values cannot be empty"})

    }
    let cate=await category.findOne({categoryname})
    if (cate){
        return res.json({message:"category already exists"})
    }
    const newcate=await category.create({id,categoryname,categorydescription})
    return res.json(newcate)
}

const getall=async(req,res)=>{
    const catg= await category.find()
    return res.json(catg)
}


const getcatg=async(req,res)=>{
    const cate=await category.findOne({id : parseInt(req.params.id)})
    // const data = await products.findById(req.params.id);

    return res.json(cate)
}

const editcatg=async(req,res)=>{
    let catg=await category.findOne({id:parseInt(req.params.id)})
    try{
        if(catg){
           const updated= await category.findOneAndUpdate({id :parseInt(req.params.id)},req.body,{new:true})
            return res.json({message:"successfull update",updated})
        }

    }
    catch(e){
        return res.json({error:"category not found"})
    }
   
}
const deletecatg = async (req, res) => {
    try {
        const catg = await category.findOneAndDelete({ id: parseInt(req.params.id) });

        if (catg) {
            return res.json({ message: "Category deleted successfully" });
        } else {
            return res.status(404).json({ message: "Category not found" });
        }
    } catch (e) {
        return res.status(500).json({ error: "Something went wrong" });
    }
}

module.exports={add,getcatg,editcatg,deletecatg,getall}
