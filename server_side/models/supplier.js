const express=require("express")
const mongoose=require("mongoose")
const category = require("./category")

const supplierschema=mongoose.Schema({
    id:{
        type:Number,
        unique:true,
        required:true

    },

    name:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    categoryname:{
        type:String,
        required:true,
        unique:true
    },
    
    number:{
        type:Number,
        unique:true,
        required:true
    },
    address:{
        type:String
    },
    created:{
        type:Date,
        default:Date.now
    }

})

const supplier=mongoose.model("supplier",supplierschema)
module.exports=supplier