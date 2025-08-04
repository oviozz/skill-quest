import {NextRequest, NextResponse} from "next/server";
import {signInSchema} from "@/schemas/auth/sign-in";
import connectDB from "@/lib/db";
import {User} from "@/lib/models/users";
import {UserType} from "@/schemas/users.type";

export async function POST(request: NextRequest) {

    try {

        const body = await request.json();

        const {
            success,
            error,
            data
        } = signInSchema.safeParse(body);


        if (!success) {
            const errors = error?.flatten().fieldErrors;

            return NextResponse.json({
                success: false,
                message: "Invalid account information",
                errors
            }, {status: 400});
        }

        await connectDB();

        const user = await User
            .findOne({ username: data?.username })
            .select({ _id: 1 })
            .lean<UserType>();

        if (user && user._id) {
            return NextResponse.json({ success: false, message: "Username is already used" }, {status: 200});
        }

        const new_user = new User({
            username: data?.username,
            password: data?.password
        });

        await new_user.save();

        return NextResponse.json({success: true}, {status: 200});

    } catch (error: any) {
        return NextResponse.json({ success: false, message: "Something went wrong!" }, { status: 500 });
    }
}