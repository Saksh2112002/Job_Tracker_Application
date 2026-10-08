const registeruser = require("../models/registeruser");
const jwt = require("jsonwebtoken");

const register = async(req,res) =>{
    try{
       const {username, email, password}= req.body;

       const existingUser = await registeruser.findOne({
              $or: [
                {username: username},
                {email: email}
                
              ]
       });
       
       if(existingUser){
           return res.status(409).send({
            message: "Username or email and password already exists"
           });
       }
 const newUser = await registeruser.create({
      username: username,
      email: email,
      password:password
      
 });

 
    res.status(201).send({
      message: "User registered successfully",
            user: {
            id: newUser._id,
            username: newUser.username,
            email: newUser.email,
            password:newUser.password
           
            
         }

      
    });

    }catch (error) {
      console.log(error);

      res.status(500).send({
         message: "Server error"
      });
    }
};

const login = async (req,res) =>{
try{
  const {username, password} = req.body;
  const user  = await registeruser.findOne({
    username: username
  });
    if (!user) {
       return res.status(401).send({
        message:"Invalid username and password"
     } );

   }
    if (user.password !== password){
       return res.status(401).send({
        message:"Invalid username and password"
    });
  }
  const token = jwt.sign(
    {
       id: user._id,
       username: user.username
    },
    process.env.JWT_SECRET,
    {
      expiresIn:"1h"
    }
  );
 

  res.status(200).send({
     message:"Login successfully",
     token: token,
     user: {
      id: user._id,
      username: user.username,
      email: user.email
     }
  });
}catch (error) {
   console.log(error);

   res.status(500).send({
    message: "Server error"
   });
}
};
const updatePassword= async (req,res) =>{
  try{
    const {password} =req.body;

    if(!password){
     return res.status(400).send({
      message:"Password is required"
     });
    }

    const user = await registeruser.findById(req.user.id);

    if(!user){
     return res.status(404).send({
      message:"User Not Found"
     });
    }
    user.password = password;

    await user.save();

    res.status(200).send({
    message:"Password Update Successfully"
    });
  }catch(error) {
   console.log(error);
   res.status(500).send({
    message:"Server error"
   });
  }
};

module.exports = {
    register,
    login,
    updatePassword
};

       

       
