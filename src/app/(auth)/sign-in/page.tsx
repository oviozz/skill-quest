"use client";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {signInSchema, SignInType} from "@/schemas/auth/sign-in";
import BrandTitle from "@/components/brand-title";
import {Label} from "@/components/ui/label";
import {Input} from "@/components/ui/input";
import Text from "@/components/text";
import Button from "@/components/ui-design/button";
import Link from "next/link";
import {useRouter} from "next/navigation";

export default function SignInPage(){

    const router = useRouter();
    const {
        register,
        formState: { errors, isSubmitting },
        handleSubmit,
        setError
    } = useForm<SignInType>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            username: "",
            password: ""
        }
    });

    const onSignInHandler = async (data: SignInType) => {
        const sign_in_response = await fetch("/api/user/sign-in", {
            method: 'POST',
            body: JSON.stringify(data)
        });

        if (!sign_in_response.ok){
            setError("root", {
                message: "Something went wrong! Try Again"
            });
        }

        const result = await sign_in_response.json();

        if (result.success){
            router.push("/dashboard");
        } else {
            setError("root", {
                message: result.message || "Something went wrong"
            });
        }
    }

    return (
        <div className={"py-24 flex flex-col items-center gap-7 px-4"}>
            <div className={"flex items-center gap-2 text-3xl"}>
                <span>Sign In</span>
                <BrandTitle className={"hidden sm:block text-3xl rotate-6 underline"} />
                <span>Account</span>
            </div>

            <form
                onSubmit={handleSubmit(onSignInHandler)}
                className={"shadow-sm bg-neutral-100 rounded-xl p-4 flex flex-col gap-4 w-full max-w-lg"}
            >
                <div className={ "space-y-1"}>
                    <Label className={"font-medium text-base"}>Username</Label>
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

                <Button
                    loading={isSubmitting}
                    loadingText={"Signing in..."}
                    className={"mt-2 py-2"}>
                    Sign In to the Account
                </Button>
            </form>

            { !!errors.root && (
                <Text
                    className={"-mt-1 text-center font-semibold text-base"}
                    variant_type={"error"}
                    content={errors.root.message}
                />
            )}

            <span>
                {"Don't have a account?"}
                <Link
                    className={"ml-2 hover:text-gray-950 hover:underline"}
                    href={"/sign-up"}>
                    Sign up
                </Link>
            </span>

        </div>
    )

}