const mongoose=require("mongoose")
const categoryschema=mongoose.Schema({
    id:{
        type:Number,
        required:true,
        unique:true

    },
    categoryname:{
        type:String,
        required:true,unique:true
    },
    categorydescription:{
        type:String,
        required:true
    }
})

const category=mongoose.model("category",categoryschema)
// export default category;
module.exports=category