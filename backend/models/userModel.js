import mongoose from "mongoose";
import bcrypt from "bcryptjs";//za hesovanje

const userSchema=mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,//ne mogu se ponavljati
    },
    password:{
        type:String,
        required:true,
    },
    isAdmin:{
        type:Boolean,
        required:true,
        default:false,
    },

}, 
    {   timestamps:true } 
);

userSchema.methods.matchPassword=async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword,this.password);
};

userSchema.pre("save", async function (next) {
    if(!this.isModified("password")) {
        next();// ako lozinka nije promenjena nece se opet hesirati
    }

    const salt=await bcrypt.genSalt(10);//10 je za kompleksnost, sto veci broj veca sigurnost
    this.password=await bcrypt.hash(this.password,salt);
});

const User=mongoose.model("User", userSchema);
export default User;


