import {verifyToken} from "../Utils/jwt.js";

export const checkAuth = (req,res,next)=>{
    try{
        const tokenFromCoookie = req.cookies?.auth;

        const tokenFromHeader = 
        req.headers.authrization?.startsWith("Bearer")
        ? req.headers.authrization.split(" ")[1]
        : null;

        const token = tokenFromCoookie || tokenFromHeader;

        if(!token){
            return res.status(401).json({
                message:"Authentication reqires"
            });
        }
        const decoded = verifyToken (token);
        if(!decoded) {
            return res.status(401).json({
                message:"Invalid or expired token"
            })
        }
        req.user = decoded;
        next();
    } catch (err){
        return res.status(500).json({
            message:"Authentication faild",
            error:err.message,
        })
    }
}