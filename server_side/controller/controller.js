const json=require("express")
const express=require("express")
const users=require("../models/models")
const jwt=require("jsonwebtoken")
const bcrypt=require("bcrypt")



const signup=async(req,res)=>{
    const{name,email,password,address,role}=req.body
    if(!name || !email || !password){
       return res.json({message:"required columns cannot be empty"})
    }
    let user=await users.findOne({email})
    if(user){
        return res.json({message:"user email already exist"})
    }
    const hashpassword=await bcrypt.hash(password,10)
    const newuser=await users.create({name,email,password:hashpassword,address,role})
    
    let token=jwt.sign({email:newuser.email,id:newuser._id},process.env.SECRET_KEY)
    return res.status(200).json({token,newuser})
}



const login=async(req,res)=>{
    const{email,password}=req.body
    if(!email || !password){
         return res.json({message:"required columns cannot be empty"})
    }

    let userdata=await users.findOne({email})
    if(userdata && await bcrypt.compare(password,userdata.password)){
        // let token=jwt.sign({email,id:userdata._id},process.env.SECRET_KEY)
        let token = jwt.sign({ email: userdata.email, id: userdata._id }, process.env.SECRET_KEY);

        return res.status(200).json({token,userdata})
    }
    else{
        return res.json({message:"invlaid credentials"})
    }
}
const getuser=async(req,res)=>{
    const getuser=await users.findById(req.params.id)
    return res.json({email:getuser.email})
}
module.exports={signup,login,getuser}

