require('dotenv').config()
const express = require("express");
const app= express();
const path = require('path');

app.use(express.json());
const coursesRouter = require('./Routes/courses.route');
const usersRouter = require("./Routes/users.route");
const {ERROR,FAIL}=require("./utils/httpStatusResponse");
const cors = require('cors');
app.use(cors())



app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


const mongoose = require('mongoose');
const URL= process.env.MONGO_URL;
mongoose.connect(URL).then(()=>{
    console.log("mongo connect success")
})

app.use("/api/courses",coursesRouter);
app.use("/api/users",usersRouter)




app.all(/.*/, (req, res) => {
  res.status(404).json({ message: 'Route not found' });
})

app.use((error,req,res,next)=>{
  return res.status(error.statusCode || 500).json({status:error.statusText || FAIL,message:error.message || 'Internal Server Error'})
})




app.listen(3000,()=>{
    console.log('port 3000 is listening')
})