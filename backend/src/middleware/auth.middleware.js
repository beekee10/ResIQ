import jwt from 'jsonwebtoken';
import blacklistModel from '../model/blacklist.model.js';

const authMiddleware = async (req,res,next) => {

    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message:"Token not provided"
        })
    }

    const isTokenBlacklisted = await blacklistModel.findOne({token})

    if(isTokenBlacklisted){
        return res.status(401).json({
            message:"Token is Invalid"
        })
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);

        req.user = decoded

        next()

    }catch(error){
        return res.status(401).json({
            message:"Invalid Token"
        })
    }
}

export default authMiddleware
