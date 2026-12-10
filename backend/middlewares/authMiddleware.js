const jwt = require("jsonwebtoken")
const User = require("../model/User")

const protect = async (req,res,next) =>{
    let token;

    if(
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ){
        try{
            token = req.headers.authorization.split(' ')[1];

            const decoded =  jwt.verify(token , process.env.JWT_TOEKN)

            req.user = await User.findById(decoded.id).select('-password');
            next()
        }catch(err){
            return res.status(401).json({message:'Not authorized, Token failed'})
        }
    }
    
    if(!token){
        return res.status(401).json({message:'Not authorized, Token failed'})

    }
}

module.exports = {protect}