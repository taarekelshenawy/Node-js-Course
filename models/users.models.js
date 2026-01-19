const mongoose = require('mongoose');
const validator = require('validator');
const rolesUsers = require("../utils/roleUsers")

const userSchema = new mongoose.Schema({
    firstName:{
          type:String,
        required:true,
    },
    lastName:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
        validate:[validator.isEmail,'email must valid email']
    },
    password:{
        type:String,
        required:true,
    },
    token:{
        type:String,
        required:true,
    },
    role:{
        type:String,
        enum:[rolesUsers.ADMIN,rolesUsers.USER],
         default:rolesUsers.USER
    },
    avatar:{
        type:String,
        default:'uploads/profile.jpg'
    }

})

module.exports=mongoose.model('User',userSchema)