"use client";
import {useForm} from "react-hook-form";
import {signUpSchema, SignUpType} from "@/schemas/auth/sign-up";
import { ResponseType } from "@/schemas/response.type";
import {zodResolver} from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import Button from "@/components/ui-design/button";
import BrandTitle from "@/components/brand-title";
import Link from "next/link";
import Text from "@/components/text";
import { useRouter } from "next/navigation";
import axios from "axios";


export default function SignupPage(){

    const router = useRouter();
    const {
        register,
        formState: { errors, isSubmitting },
        handleSubmit,
        setError,
    } = useForm<SignUpType>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            username: "",
            password: "",
            confirm_password: ""
        }
    });

    const onSignUpHandler = async (data: SignUpType) => {

        const create_user_response = await axios.post("/api/user/sign-up", data);
        const result = create_user_response.data as ResponseType;

        if (result.success){
            router.push("/dashboard");
        } else {
            setError("root", {
                message: result.message
            });
        }
    }

    return (
        <div className={"py-24 flex flex-col items-center gap-7 px-4"}>

            <div className={"flex items-center gap-2 text-3xl text-balance"}>
                <span>Create Your</span>
                <BrandTitle className={"hidden sm:block text-3xl rotate-6 underline"} />
                <span>Account</span>
            </div>

            <form
                onSubmit={handleSubmit(onSignUpHandler)}
                className={"shadow-sm bg-neutral-100 rounded-xl p-4 flex flex-col gap-4 w-full max-w-lg"}
            >
                <div className={"space-y-1"}>
                    <Label className={"font-medium text-base"}>Username:</Label>
                    <Input
                        className={"border borde"}
                        placeholder={"Pick a username..."}
                        {...register("username")}
                    />
                    { !!errors.username?.message && (
                        <Text
                            variant_type={"error"}
                            content={errors.username.message}
                        />
                    )}
                </div>

                <div className={"space-y-1"}>
                    <Label className={"font-medium text-base"}>Password</Label>
                    <Input
                        type={"password"}
                        {...register("password")}
                        placeholder={"**********"}
                    />
                    { !!errors.password?.message && (
                        <Text
                            variant_type={"error"}
                            content={errors.password.message}
                        />
                    )}
                </div>

                <div className={"space-y-1"}>
                    <Label className={"font-medium text-base"}>Confirm Password</Label>
                    <Input
                        {...register("confirm_password")}
                        placeholder={"Type the same password"}
                    />
                    { !!errors.confirm_password?.message && (
                        <Text
                            variant_type={"error"}
                            content={errors.confirm_password.message}
                        />
                    )}
                </div>

                <Button
                    loading={isSubmitting}
                    loadingText={"Submitting..."}
                    className={"mt-2 py-2"}
                >
                    Create an Account
                </Button>

                { !!errors.root && (
                    <Text
                        className={"-mt-1 text-center font-semibold text-base"}
                        variant_type={"error"}
                        content={errors.root.message}
                    />
                )}
            </form>

            <span>
                Already have a account?
                <Link
                    className={"ml-2 hover:text-blue-950 hover:underline"}
                    href={"/sign-in"}>
                    Sign in
                </Link>
            </span>
        </div>
    )
}