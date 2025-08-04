
import mongoose, {Schema, Model} from "mongoose";
import bcrypt from 'bcrypt';


const userModel = new Schema({
    username: {
        index: true,
        type: String,
        required: [true, "Username is required"],
        unique: true,
        trim: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: 5
    },
    xp: {
        type: Number,
        required: false,
        default: 0
    }
}, { timestamps: true });


userModel.pre("save", async function (this, next) {
    if (!this.isModified("password")) return next();

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        return next();
    } catch (err: any){
        return next(err as Error)
    }
})

export const User = mongoose.models.User || mongoose.model("User", userModel);
