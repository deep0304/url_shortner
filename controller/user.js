const User = require('../model/user');
const { v4: uuidv4 } = require("uuid");
const { setUser } = require("../service/auth")
const handleCreateUser = async(req, res) => {
    try {
        const body = req.body;
        if(!body.firstName || !body.email || !body.password){
            return res.status(400).json({msg:"Please provide all the required fields"});
        }
        const existingUser = await User.findOne({email:body.email});
        if(existingUser) {
            return res.status(201).json({msg:"User already exist. Please try login"});
        }

        const newUser = await User.create({
            firstName: body.firstName,
            lastName: body.LastName,
            email: body.email,   
            password: body.password
        })
        return res.render('home')
        //return res.status(201).json({msg:`User created successfully.Here is user id , ${newUser._id}`});
    }
    catch(err) {
        return res.status(500).json({msgg:"User cant be created at the moment"});
    }

}
const handleGetUserById = async(req, res) => {


    try{
        const userId = req.params.id;

        //Also check for the malicious input for the userId or inputs
        if(!userId) {
            return res.status(400).json({msg : "User Id is required"});
        }
        const user = await User.findById(userId);
        if(!user) {
            return res.status(404).json({msg:"User does not exist"});

        }

        return res.status(200).json({ msg: "User fetched successfully", user:{
            id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            age: user.age
        }})
    }
    catch(err){
        res.status(500).json({msg: "Error occurred while fetching user"});
    }
}

const handleUserLogin = async(req,res) => {
    try{
        const { email, password } = req.body;
        const user = await  User.findOne({ email, password });
       
        if(!user) {
            return res.render("login",{
                error:"Invalid username or password",
            })
        }
        const sessionId = uuidv4();
        setUser(sessionId,user);
        res.cookie("uuid",sessionId);
        return res.redirect("/");
    }
    catch(err) {
        return res.status(500).json({msg:"Request couldnt made"});
    }

}

module.exports = { handleCreateUser, handleGetUserById, handleUserLogin };