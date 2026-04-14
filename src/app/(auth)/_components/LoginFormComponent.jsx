// 

"use client";

import React, { useState } from "react";
import { Button } from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { loginAction } from "../../../action/auth.action";


const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(3, "Password must be at least 3 characters"),
});

export default function LoginFormComponent() {
  const [submitError, setSubmitError] = useState("");


  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // 3. Handle Form Submission
  const onSubmit = async (data) => {
    setSubmitError(""); 
    try {
      const res = await loginAction(data);
      
    
      if (res?.error) {
        setSubmitError(res.error);
      }
      
      console.log("Login Response:", res);
    } catch (error) {
      console.error("Login failed:", error);
      setSubmitError("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <form
      className="mt-8 space-y-5"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      {/* Global Submit Error Message */}
      {submitError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {submitError}
        </div>
      )}

 
      <div>
        <label
          htmlFor="login-email"
          className="block text-sm font-medium text-gray-700"
        >
          Email
        </label>
        <input
          id="login-email"
          type="email"
          autoComplete="email"
          {...register("email")}
          className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none ring-lime-400/20 transition-all focus:ring-2 ${
            errors.email
              ? "border-red-500 focus:border-red-500"
              : "border-gray-200 focus:border-lime-400"
          }`}
          placeholder="you@example.com"
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
        )}
      </div>


      <div>
        <label
          htmlFor="login-password"
          className="block text-sm font-medium text-gray-700"
        >
          Password
        </label>
        <input
          id="login-password"
          type="password"
          autoComplete="current-password"
          {...register("password")}
          className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none ring-lime-400/20 transition-all focus:ring-2 ${
            errors.password
              ? "border-red-500 focus:border-red-500"
              : "border-gray-200 focus:border-lime-400"
          }`}
          placeholder="••••••••"
        />
        {errors.password && (
          <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
        )}
      </div>

      <Button
        type="submit"
        variant="solid"
        isLoading={isSubmitting}
        disabled={isSubmitting}
        className="w-full rounded-full bg-lime-400 py-3.5 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-lime-300 disabled:opacity-70"
      >
        {isSubmitting ? "Logging in..." : "Log In"}
      </Button>
    </form>
  );
}