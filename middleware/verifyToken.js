const jwt = require('jsonwebtoken');
const AppError = require('../utils/appError');
const {FAIL}=require('../utils/httpStatusResponse')


const verifyToken =(req,res,next)=>{
  
   const authHeader = req.headers['Authorization'] || req.headers["authorization"];
   if(!authHeader){
      const error = AppError.create('token is require',401,FAIL)
     return next(error) 
   }
    const token =authHeader.split(" ")[1];
   try{
    const currentUser=jwt.verify(token,process.env.SECRET_KEY);
    req.currentUser=currentUser;
    next();
   }catch(err){
     const error = AppError.create('invalid token',401,FAIL)
     return next(error) 
   }


   


}

module.exports=verifyToken