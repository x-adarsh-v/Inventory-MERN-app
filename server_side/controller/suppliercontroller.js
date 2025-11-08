const json=require("express")
const supplier=require("../models/supplier")
const category=require("../models/category")



const add=async(req,res)=>{
    const{id,name,email,categoryname,number,address,created}=req.body
    if(!id||!name || !email || !number || !categoryname){
        return res.json({message:"required fields cannot be empty"})
    }
    console.log("Category name from request:", categoryname);
    let cate = await category.findOne({ categoryname });
    console.log("Matched category from DB:", cate);


    let cat=await category.findOne({categoryname})
    if(!cat){
        return res.json({message:"category not found"})
    }

    let supp=await supplier.findOne({email})
    if(supp){
        return res.json({message:"Email already exist"})

    }
    const newsupp= await supplier.create({id,name,email,categoryname,number,address,created})
    return res.json(newsupp)
}


const getall=async(req,res)=>{
    const supp=await supplier.find()
    return res.json(supp)
}


const get=async(req,res)=>{
    const supp=await supplier.findOne({id:parseInt(req.params.id)})
    return res.json(supp)

}

const edit=async(req,res)=>{
    let supp=await supplier.findOne({id:parseInt(req.params.id)})
    try{
        if(supp){
            const updated= await supplier.findOneAndUpdate({id:parseInt(req.params.id)},req.body,{new:true})
            return res.json({message:"update successfull",updated})
        }
    }
    catch(e){
        return res.json({message:"There occured an error in updation"})
    }
}



const delet=async(req,res)=>{
    
    try{
            let supp=await supplier.findOneAndDelete({id:parseInt(req.params.id)})
            if(supp){
                return res.json({message:"Supplier deleted Success"})
            }
            else{
                return res.json({message:"Supplier not found"})
            }
        
    }
    catch(e){
        return res.json({Message:"something went wrong"})
    }
}


module.exports={add,getall,get,edit,delet}