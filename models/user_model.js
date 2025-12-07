import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const addressSchema = new mongoose.Schema({
  fullName: String,
  phone: String,
  pincode: String,
  state: String,
  city: String,
  area: String,
  landmark: String,
  isDefault: { type: Boolean, default: false }
});

const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    googleId: {
        type: String,
        
    },
    addresses: [addressSchema]
},
    { timestamps: true },

)



userSchema.pre("save", async function (next) {
    if (this.isModified("password")) {
        this.password = await bcrypt.hash(this.password, 12);
    }
});

userSchema.methods.comparePassword = async function (candidatepassword, userpassword) {
    return await bcrypt.compare(candidatepassword, userpassword);
}

export default mongoose.model("User", userSchema);