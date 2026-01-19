const AppError = require("../utils/appError")

module.exports=(...roles)=>{
    console.log('roles',roles)
     
    return (req,res,next)=>{
        if(!roles.includes(req.currentUser.role)){
             const error = AppError.create('this is not admin',400)
          return  next(error)
        }
      next()
    }
}