// const {Courses}=require("../data/courses.data");
const {validationResult } = require('express-validator');
const Courses = require("../models/courses.models")
const {SUCCESS,FAIL}=require('../utils/httpStatusResponse');
// const { Error } = require('mongoose');
const AppError= require('../utils/appError.js')

const asyncWrapper = require('../middleware/asyncWrapper.js')



const getCourse =asyncWrapper(async(req,res)=>{
    const query = req.query;
   const limit = query.limit || 10;
   const page = query.page || 1;
   const skip =(page-1) * limit;
    const Course = await Courses.find({},{"__v":false}).limit(limit).skip(skip)
    res.json({success:SUCCESS,data:{courses:Course}})
});

const getSingleCourse = asyncWrapper(
    async (req,res,next)=>{
    const coursesId=req.params.id;
     const Course = await Courses.findById(coursesId);
     
     if(!Course){
    const error = AppError.create("course not found",404,FAIL)
    return next(error)
     }
        // return res.status(404).json({success:FAIL,data:"course not found"})
    res.json({success:SUCCESS,data:{Course}})
    
    // try{
   

    // }catch(e){
    // return res.status(400).json({success:ERROR,data:e.message})
    // }
 
});

const createCourse =asyncWrapper(async (req,res)=>{
    const newCourse = new Courses(req.body);
    await newCourse.save()
     const result = validationResult(req);
    if (!result.isEmpty()) {
    const error = AppError.create(result.array(),400,FAIL)
    return next(error)
    }
    res.json({success:SUCCESS,data:"course addedd"})

});

const updateCourse =asyncWrapper(async(req,res)=>{
    const courseId = req.params.courseId;
    const Course = await Courses.updateOne({ _id: courseId }, {$set:{...req.body}});
    if(!Course){
    const error = AppError.create("course not found",400,FAIL)
    return next(error)
        // return res.status(404).json({success:FAIL,data:"course not found"})
    }
    res.status(200).json({success:SUCCESS,data:{course:Course}})


});

const deleteCourse =asyncWrapper(async(req,res)=>{
    const courseId = req.params.courseId;
    const data =await Courses.findByIdAndDelete({ _id:courseId })
    res.status(200).json({success:SUCCESS,data:null})
  
});

module.exports={
    getCourse,
    getSingleCourse,
    createCourse,
    updateCourse,
    deleteCourse
}




