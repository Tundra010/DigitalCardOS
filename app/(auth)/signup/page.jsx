"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import AuthCard from "@/components/AuthCard";
import AuthInput from "@/components/AuthInput";
import AuthButton from "@/components/AuthButton";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function signup(e) {
    e.preventDefault();

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) return alert(error.message);

    await fetch("/api/auth/create-user", {
      method: "POST",
      body: JSON.stringify({ email }),
    });

    window.location.href = "/verify";
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-200">
      <AuthCard>
        <form onSubmit={signup} className="space-y-4">
          <h1 className="text-3xl font-bold text-gray-900">Create Account</h1>

          <AuthInput type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />

          <AuthInput
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <AuthButton>Sign Up</AuthButton>

          <a href="/login" className="text-gray-700 text-sm">
            Already have an account?
          </a>
        </form>
      </AuthCard>
    </div>
  );
}
