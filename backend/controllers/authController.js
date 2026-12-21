const jwt  = require("jsonwebtoken")
const User = require("../model/User")

const generateToken = (id) =>{
    return jwt.sign({id}, process.env.JWT_TOKEN , {
        expiresIn : "7d",
    })
}

exports.registerUser = async (req,res)=>{
    const {name, email , password} = req.body

    try{
        if( !name || !email || !password){
            return res.status(400).json({message:"Please fill all the fields!"})
        }

        const UserExists = await User.findOne({email})

        if(UserExists){
            return res.status(400).json({message:"User already exists"})
        }

        const user = await User.create({name, email, password})

        if(user){
            res.status(201).json({
                _id:user._id,
                name:user.name,
                email:user.email,
                token : generateToken(user._id)
            })
        }else{
            res.status(400).json({message:"Invaild User Data"})
        }
    }catch(err){
        res.status(500).json({message : err.message ||  "Server Error"})
    }
}

exports.loginUser = async (req,res) =>{
     const {email,password} = req.body

     try{
        const user = await User.findOne({email}).select("+password")
        if(user && (user.matchPassword(password))){
            res.json({
                 _id:user._id,
                name:user.name,
                email:user.email,
                token : generateToken(user._id),

                businessName : user.businessName || "",
                address : user.address || "",
                phone : user.phone || ""
            })
        }else{
            res.status(401).json({message: "Invalid credentials"})
        }
     }catch(err){
        res.status(500).json({message : "Server Error"})
    }
}

exports.getMe = async(req,res) =>{
    try{
        const user = await User.findById(req.user._id)
        res.json({
            _id:user._id,
            name:user.name,
            email:user.email,
            token : generateToken(user._id),
            
            businessName : user.businessName || "",
            address : user.address || "",
            phone : user.phone || ""
        })
    }catch(err){
        res.status(500).json({message : "Server Error"})
    }
}
exports.updateUserProfile = async(req,res) =>{
    try{
        const user = await User.findById(req.user._id)
        if(user){
            user.name = req.body.name || user.name,
            user.businessName = req.body.businessName || user.businessName,
            user.address = req.body.address || user.address,
            user.phone = req.body.phone || user.phone

            const updatedUser= await user.save()

            res.json({
                _id:updatedUser._id,
                name:updatedUser.name,
                email:updatedUser.email,
                businessName:updatedUser.businessName,
                address:updatedUser.address,
                phone:updatedUser.phone,
            })
        }else{
            res.status(400).json({message:"user not Found"})
        }
    }catch(err){
        res.status(500).json({message : "Server Error"})
    }
}
