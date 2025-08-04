import {NextRequest, NextResponse} from "next/server";
import {signInSchema} from "@/schemas/auth/sign-in";
import {User} from "@/lib/models/users";
import {UserType} from "@/schemas/users.type";
import bcrypt from "bcrypt";
import connectDB from "@/lib/db";

export async function POST(request: NextRequest){

    try {

        const body = await request.json();

        const {
            success,
            data,
        } = signInSchema.safeParse(body);

        if (!success){
            return NextResponse.json({
                success: false,
                message: "Invalid account information"
            }, { status: 400 });
        }

        await connectDB();

        const user = await User
            .findOne({ username: data?.username })
            .select({ _id: 1, password: 1 })
            .lean<UserType>();


        if (!user || !user?._id){
            return NextResponse.json({ success: false, message: "Account not found" }, { status: 401 });
        }

        const compare_password = await bcrypt.compare(data?.password, user.password);

        if (!compare_password){
            return NextResponse.json({ success: false, message: "Username or Password is wrong" }, { status: 401 });
        }

        return NextResponse.json({ success: true}, { status: 200 });

    } catch (error: any){
        console.log("[SIGN_IN] Error", error);
        return NextResponse.json({ success: false, message: "Something went wrong"}, { status: 500 });
    }

}