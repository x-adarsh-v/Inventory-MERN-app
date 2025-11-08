const json=require("express")
const supplier=require("../models/supplier")
const category=require("../models/category")
const product=require("../models/products")


const add=async(req,res)=>{
    const{id,name,description,price,stock,categoryname,suppliername}=req.body
    if(!id||!name || !price || !stock || !categoryname || !suppliername){
        return res.json({message:"required fields cannot be empty"})
    }

    let cat=await category.findOne({categoryname})
    let sup=await supplier.findOne({name:suppliername})
    

    if(!cat || !sup){
        return res.json({message:"category or supplier not found"})
    }

    const newprod= await product.create({id,name,description,price,stock,categoryname,suppliername})
    return res.json(newprod)
}


const getall=async(req,res)=>{
    const prod=await product.find()
    return res.json(prod)
}


const get=async(req,res)=>{
    const prod=await product.findOne({name:(req.params.name)})
    return res.json(prod)

}

const edit=async(req,res)=>{
    let prod=await product.findOne({name:(req.params.name)})
    try{
        if(prod){
            const updated= await product.findOneAndUpdate({name:(req.params.name)},req.body,{new:true})
            return res.json({message:"update successfull",updated})
        }
    }
    catch(e){
        return res.json({message:"There occured an error in updation"})
    }
}



const delet=async(req,res)=>{
    
    try{
            let supp=await product.findOneAndDelete({name:(req.params.name)})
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