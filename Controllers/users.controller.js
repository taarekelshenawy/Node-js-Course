

const {SUCCESS,FAIL}=require('../utils/httpStatusResponse');
const AppError= require('../utils/appError.js');
const Users = require('../models/users.models.js');
const bcript = require('bcryptjs');
const jwt = require('jsonwebtoken');

const GenerateToken = require('../utils/generateToken.js')


const asyncWrapper = require('../middleware/asyncWrapper.js')





const getAllUsers=asyncWrapper(async(req,res)=>{
       const query = req.query;
       const limit = query.limit || 20;
       const page = query.page || 1;
       const skip =(page-1) * limit;
        const user = await Users.find({},{"__v":false,"password":false,"token":false}).limit(limit).skip(skip)
        res.json({success:SUCCESS,data:{Users:user}})

});

const Register=asyncWrapper(async(req,res,next)=>{

const {email,firstName,lastName,password,role}=req.body;
console.log('the request file',req)
    const oldUser = await Users.findOne({email:email});
    if(oldUser){
    const error = AppError.create('email already exists',400,FAIL)
     return next(error) 
    }
    const HashPassword = await bcript.hash(password,8)
      const newUser = new Users({firstName,lastName,email,password:HashPassword,avatar:req.file.filename});

      const token = GenerateToken({email:newUser.email,id:newUser._id,role:role})
      newUser.token = token;
     await newUser.save()

    res.json({success:SUCCESS,data:{user:newUser}})
})


const Login=asyncWrapper(async(req,res,next)=>{
    const{email,password}=req.body;
    if(!email || !password){
     const error = AppError.create('email and password are required',400,FAIL)
     return next(error) 
    }
    const user = await Users.findOne({email:email});

    if (!user) {
    return next(AppError.create('user not found', 404, FAIL));
    }

    const matchedUser= await bcript.compare(password, user.password); 
    if(matchedUser){

     const token = GenerateToken({email:user.email,id:user._id,role:user.role})
      user.token = token;
        res.json({success:SUCCESS,data:{token}}) 
    }else{
     const error = AppError.create('invalid email or password',400,FAIL)
     return next(error)  
    }
    
    


})

module.exports={
   getAllUsers,
   Register,
   Login,
}



