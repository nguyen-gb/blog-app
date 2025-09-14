"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import Link from "next/link";
import { useMutation } from "@tanstack/react-query";

import { SignUpData, signUpSchema } from "@/utils/rule";
import Input from "@/components/Input";
import Button from "@/components/Button";
import authApi from "@/apis/auth.api";
import path from "@/constants/path";

export default function SignUpForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpData>({
    resolver: zodResolver(signUpSchema),
  });

  const signUpMutation = useMutation({
    mutationFn: (body: SignUpData) => authApi.signUp(body),
  });

  const onSubmit = handleSubmit((body) => {
    try {
      signUpMutation.mutate(body, {
        onSuccess: () => {
          window.location.href = path.login;
          toast.success("Sign up successful! You can now login.");
        },

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        onError: (error: any) => {
          toast.error(error.response?.data?.message || "Sign up failed");
        },
      });

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Sign up failed");
    }
  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-foreground px-4">
      <div className="w-full max-w-md rounded-2xl bg-foreground/5 p-6 sm:p-8 shadow-lg">
        <h1 className="mb-6 text-center text-xl sm:text-2xl font-bold text-primary">
          Create an Account
        </h1>

        <form onSubmit={onSubmit} className="space-y-3 sm:space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="Enter your email"
            register={register}
            name="email"
            error={errors.email}
          />

          <Input
            label="Username"
            placeholder="Enter your username"
            register={register}
            name="username"
            error={errors.username}
          />

          <Input
            label="Full Name"
            placeholder="Enter your full name"
            register={register}
            name="fullname"
            error={errors.fullname}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            register={register}
            name="password"
            error={errors.password}
          />

          <Button type="submit" variant="primary" className="w-full">
            Sign Up
          </Button>

          <Link href={path.login} passHref>
            <Button type="button" variant="outline" className="mt-2 w-full">
              Login
            </Button>
          </Link>
        </form>
      </div>
    </div>
  );
}
