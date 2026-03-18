const express=require('express')
const dotenv = require('dotenv')
const connectdb= require('./config/db')
const cors = require('cors')


const authroutes = require('./routers/Authrouter')
const shiftroutes = require('./routers/Shiftrouter')

dotenv.config();
connectdb();
 const app = express()

 app.use(cors());

 app.use(express.json());

 app.use('/api/auth',authroutes)
 app.use('/api/shift',shiftroutes)

 const PORT = 5000;

 app.listen(5000,()=>{
    console.log('server is running in ${PORT}')
 });