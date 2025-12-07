import { login, register } from "../services/authService.js";

export const registerUser = async (req, res) => {
    const { username, email, password } = req.body;
       console.log("BODY:", req.body); 
    try {
        const user = await register(username, email, password);
        if (user.error) {
       return res.status(400).json({ error: user.error });
      }
        return res.status(201).json(user);
    } catch (error) {
            console.error("REGISTER ERROR:", error.message); // 🔍 PRINT ERROR

       return res.status(500).json({message:'error registering user'});
    }
}

export const loginUser = async (req, res) =>{
    const { email,password} = req.body;
    try {

        const loginuser = await login(email,password);
        console.log(loginuser);
        
        if(loginuser.error) {
            return res.status(400).json({error:loginuser.error});
        }
        if(!loginuser) {
     return res.status(401).json({message:'invalid credentials'});
     }
        return res.status(200).json(loginuser);
    } catch (error) {
        console.error("Login Controller Error:", error);
      return res.status(500).json({message:'Login error'});
    }
}

