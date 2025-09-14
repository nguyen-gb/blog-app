"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import Link from "next/link";
import { useMutation } from "@tanstack/react-query";

import { LoginData, loginSchema } from "@/utils/rule";
import Input from "@/components/Input";
import Button from "@/components/Button";
import authApi from "@/apis/auth.api";
import path from "@/constants/path";

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
  });

  const loginMutation = useMutation({
    mutationFn: (body: LoginData) => authApi.login(body),
  });

  const onSubmit = handleSubmit((body) => {
    try {
      loginMutation.mutate(body, {
        onSuccess: () => {
          window.location.href = path.home;
          toast.success("Login successful!");
        },

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        onError: (error: any) => {
          toast.error(error.response?.data?.message || "Login failed");
        },
      });

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-foreground px-4">
      <div className="w-full max-w-md rounded-2xl bg-foreground/5 p-6 sm:p-8 shadow-lg">
        <h1 className="mb-6 text-center text-xl sm:text-2xl font-bold text-primary">
          Sign In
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
            label="Password"
            type="password"
            placeholder="Enter your password"
            register={register}
            name="password"
            error={errors.password}
          />

          <Button type="submit" variant="primary" className="w-full">
            Login
          </Button>

          <Link href={path.signUp} passHref>
            <Button type="button" variant="outline" className="mt-2 w-full">
              Sign Up
            </Button>
          </Link>
        </form>
      </div>
    </div>
  );
}
