import jwt from 'jsonwebtoken';

exports.generateToken = (payload, expiresIn ="1h")=>{
    return jwt.sign(payload,process.env.JWT_SECRET,{expiresIn});
};

exports.verifytoken = (token)=>{
    try{
        return jwt.verify(token, process.env.JWT_SECRET)
    } catch(err){
        return null;
    }
}