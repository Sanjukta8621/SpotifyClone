const { default: mongoose } = require("mongoose");
const userModel= require("../models/user.model")
const jwt = require("jsonwebtoken")
const cookieParser= require("cookie-parser")
const bcrypt= require("bcryptjs")

/////////////////////////////////Registration//////////////////////////////
async function registerUser(req,res) {

    const {username, email,password, role="user"} = req.body;

    //checking if the username/email already exisists or not
    const isUserAlreadyExsists = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })
    
    if(isUserAlreadyExsists) {
        return res.status(409).json({
            message: "User already exsists!"
        })
    }



    //Password HAshing
    const hashed= await bcrypt.hash(password, 10);




    //if not present then create user
    const user= await userModel.create({
        username,
        email,
        password: hashed,
        role
    })


    //token generated using user given data
    const token =await jwt.sign({
        id:user._id,
        role:user.role
    },process.env.JWT_SECRET
)


    //now need to save this token inside cookies
    res.cookie("token", token)

    // console.log("USER DATA:", user)

    //now send res to server
    res.status(201).json({
        message: "User created successfully!",
        user: {
            id:user._id,
            name:user.username,
            mail:user.email,
            role:user.role,
            pass:user.password
        }
    })
}
///////////////////////////////////////////////////////////////////////////



/////////////////////////////Login/////////////////////////////////////////
async function loginUser(req,res) {

    const {username, email,password} = req.body

    const user= await userModel.findOne({
       
       $or:[
        {username},
        {email}
       ]
    })

    if (!user) {
        return res.status(401).json({
            message:"No user found!! Try correct credential or sign up!"
        })
    }


    //password in db or not then correct or not
    const isPasswordValid = await bcrypt.compare(password, user.password)  //flag returnns boolean

    if (!isPasswordValid) {
        return res.status(401).json({
            message:" Wrong credential !"
        })
    }

    //if valid password and user info then create token and log in
    const token =await jwt.sign({
        id:user._id,
        role:user.role
    },process.env.JWT_SECRET
  )

  res.cookie("token", token)

  res.status(200).json({
    user: {
        name: user.username,
        mail: user.email,
        role: user.role
    },

     message: "Login Success!!"
  })
    
}
//////////////////////////////////////////////////////////////////////////



module.exports= {registerUser ,loginUser}