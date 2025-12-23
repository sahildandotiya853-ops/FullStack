import bcrypt from "bcrypt";
import { User } from "../models/user.js";
import jwt from "jsonwebtoken";

const signup = async (req, res) => {
    try{
        const { name, email, password } = req.body;
        const user = await User.findOne({ email });
        if(user) return res.status((409)).json({ message: "User already exists"});
        const newUser = new User({ name, email, password });
        newUser.password = await bcrypt.hash(password, 10);
        await newUser.save();
        res.status(201).json({ message: "User created successfully", success: true});
        

    }catch(error){
        res.status(500).json({ message: "Internal Server Error", success: false});
    }
}

const login = async (req, res) => {
    // Login logic to be implemented
    try{
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if(!user) return res.status(404).json({ message: "User not found", success: false});
        const ispassvalid = await bcrypt.compare(password, user.password);
        if(!ispassvalid) return res.status(401).json({message: "invalid password", success: false});
        const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '3h' });
        res.status(200).json({ message: "Login successful", success: true, token, user: { name: user.name, email: user.email} });

    }catch(error){
        res.status(500).json({ message: "Internal Server Error", success: false});
    }
}

export {signup, login};