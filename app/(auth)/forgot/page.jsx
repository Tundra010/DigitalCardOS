"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import AuthCard from "@/components/AuthCard";
import AuthInput from "@/components/AuthInput";
import AuthButton from "@/components/AuthButton";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  async function reset(e) {
    e.preventDefault();
    await supabase.auth.resetPasswordForEmail(email);
    alert("Password reset link sent.");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-200">
      <AuthCard>
        <form onSubmit={reset} className="space-y-4">
          <h1 className="text-3xl font-bold text-gray-900">Reset Password</h1>

          <AuthInput type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />

          <AuthButton>Send Reset Link</AuthButton>
        </form>
      </AuthCard>
    </div>
  );
}
