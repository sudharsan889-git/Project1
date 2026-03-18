const User = require("../Models/User");
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken');

const registerUser = async(req,res)=>{
    const {name,email,password}=req.body

    const userExists= await User.findOne({email})
    if(userExists){
        return res.status(400).json("user already exists")
    }
    const hashedPassword = await bcrypt.hash(password,10)
     const user = await User.create({
        name,
        email,
        password:hashedPassword,
     })
     if (user){
        res.status(201).json({
            _id: user.id,
            name:user.name,
            email:user.email,
            token:token(user._id)

        })
     }
    
}
 
const login = async(req,res)=>{
    const {email,password}=req.body

    try{
        const user = await User.findOne({email})

        if(user&& (await bcrypt.compare(password,user.password))){
            res.json({
                _id: user.id,
                name:user.name,
                email: user.email,
                password:user.password,
                token:token(user._id),
            })
        }
    }
    catch (error){
        res.status(500).json({message:"error"})
    }
}
const token = (id)=>{
    return jwt.sign({id},process.env.JWT_secret,{
        expiresIn:'1D',
    })
}
module.exports= {registerUser,login}