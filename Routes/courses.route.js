const express = require("express");

const CoursesController= require("../Controllers/courses.controller");

const {body} = require('express-validator');

const {validationSchema} =require("../middleware/validationSchema")

const router = express.Router();

const verifyadmin = require("../middleware/verifyAdmin");
const userRoles = require("../utils/roleUsers");
const rolesUsers = require("../utils/roleUsers");
const verifyToken = require("../middleware/verifyToken")



router.get("/",CoursesController.getCourse)


router.get("/:id",CoursesController.getSingleCourse)

router.post("/",validationSchema,CoursesController.createCourse)


router.patch("/:courseId",CoursesController.updateCourse)


router.delete("/:courseId",verifyToken,verifyadmin(rolesUsers.ADMIN),CoursesController.deleteCourse)

module.exports=router;