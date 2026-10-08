const mongoose = require("mongoose")

const registeruserSchema = new mongoose.Schema({

    username:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },
   password: {
     type:String,
     required:true
   },
},{
    timestamps: true
}
);

module.exports = mongoose.model(
    "RegisterUser",
    registeruserSchema
);