const mongoose = require("mongoose");

const productSchema = mongoose.Schema({
    id:{
        type:Number,
        required:true,
        unique:true
    },
  name: { 
    type: String, 
    required: true 
  },
  description: { 
    type: String, 
     
  },
  price: { 
    type: Number, 
    required: true 
  },
  stock: { 
    type: Number, 
    required: true 
  },
  categoryname: { 
    type: String, 
    required: true 
  },
  suppliername: { 
    type: String,  
    required: true 
  }
});

const product = mongoose.model("product", productSchema);
module.exports = product;
