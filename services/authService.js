import User from "../models/user_model.js";
import CustomResponse from "../utils/customresponse.js";
import { generateToken } from "../utils/jwt.js";
export const register = async (username,email,password) => {
    if(!username || !email || !password) return { error: "Username, email & password are required" };
    if(password.length < 6) return {error: "Password must be at least 6 characters"}
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name: username,
            email,
            password: hashedPassword
        })
        return new CustomResponse()
      .statusCode(201)
      .message("Profile Created Successfully")
      .data({
        userId: user._id,
      })
      .response(res);
        
    } catch (error) {
           if(error.code === 11000) {
            return {error: 'User already exists'};
        }
        return {error: error.message};
    }
}

export const login = async (email, password)=>{
    try {
        const user = await User.findOne({email});
        if(!user) return {error: "User does not exist"};
        const isPasswordValid = await user.comparePassword(password, user.password);
        if(!isPasswordValid) return {error: "Invalid Password"};
        return new CustomResponse()
      .statusCode(200)
      .message("Login successful")
      .data({
        userId: user._id,
        token: generateToken(user)
      })
      .response(res);
    } catch (error) {
        console.log(error.message);
        
    }
}