import { json } from "express";
import jwt from "jsonwebtoken";
import User  from "../models/userModel.js";

const generateToken=(res,userId) => {
    const token=jwt.sign({userId},process.env.JWT_SECRET,
        {
            expiresIn:"30d",

        });

        res.cookie("jwt", token, {
            httpOnly:true,
            sameSite:"strict",
            maxAge:30*24*60*60*1000,//cuva se 30 dana
        });
};

export default generateToken;

