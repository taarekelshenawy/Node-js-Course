const {body} = require('express-validator');

const validationSchema =[
    body('title').notEmpty().isLength({min:5}).withMessage("title is required"),
    body('price').isNumeric()
]

module.exports={validationSchema}