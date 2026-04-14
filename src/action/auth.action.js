// "use server";

// import { signIn } from "next-auth/react";
// import { isRedirectError } from "next/dist/client/components/redirect-error";
// import {  registerService } from "../service/auth.service";

// // ✅ LOGIN
// export async function loginAction(data) {
//   console.log("data in action: ", data);
//   const { email, password } = data;
//   console.log("this is email :", email);
//   try {
//     const res = await signIn("credentials", {
//       email,
//       password,
//       redirectTo: "/products",
//     });
//     if (res && res.error) {
//       throw new Error("Error");
//     }
//     console.log("res from server :", res);
//     return res;
//   } catch (error) {
//     if (isRedirectError(error)) {
//       throw error;
//     }
//   }
// }

// export async function registerAction(formData) {
//   try {
//     const result = await registerService(formData);

//     return {
//       success: true,
//       data: result,
//     };
//   } catch (error) {
//     return {
//       success: false,
//       errors: error?.errors || null,
//       message: error?.title || "Register failed",
//     };
//   }
// }




"use server";

import { loginService } from "../service/auth.service";

export async function loginAction(data) {
  try {
    const res = await loginService(data);
    return res;
  } catch (err) {
    return { error: err?.message || "Login failed" };
  }
}