const express = require("express");
const multer  = require('multer');
const AppError=require("../utils/appError");
const {FAIL}=require('../utils/httpStatusResponse');
// const upload = multer({ dest: 'uploads/' })

const usersController= require("../Controllers/users.controller");

const {body} = require('express-validator');

const {validationSchema} =require("../middleware/validationSchema")

const router = express.Router();
const verifyToken =require("../middleware/verifyToken")

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads')
  },
  filename: function (req, file, cb) {
    console.log(file)
    const ext = Date.now()+`.${file.mimetype.split('/')[1]}`
    cb(null, 'user' + '-' + ext)
  }
})
const fileFilter=(req, file, cb)=>{
    if(file.mimetype.split('/')[0]!=='image'){
         cb(AppError.create('there is no image',400,FAIL) , false);
    }else{
         cb(null, true);
    }

}
const upload = multer({ storage: storage,fileFilter: fileFilter})

router.get("/",verifyToken,usersController.getAllUsers);
router.post("/",upload.single('avatar'),usersController.Register);
router.post("/Login",usersController.Login)



module.exports=router;