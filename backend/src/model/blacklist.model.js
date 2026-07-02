import mongoose, { mongo } from "mongoose";

const blacklistModelSchema = new mongoose.Schema({
    token:{
        type:String,
        required:[true,"token is required to added in blacklist"]
    }
},
{
    timestamps:true
})

const blacklistModel = mongoose.model("blacklistTokens",blacklistModelSchema);

export default blacklistModel;