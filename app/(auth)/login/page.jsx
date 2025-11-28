"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import AuthCard from "@/components/AuthCard";
import AuthInput from "@/components/AuthInput";
import AuthButton from "@/components/AuthButton";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function login(e) {
    e.preventDefault();

    const rl = await fetch("/api/auth/rate-limit");
    if ((await rl.json()).blocked) return alert("Too many attempts");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
      return;
    }

    window.location.href = "/dashboard";
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-200">
      <AuthCard>
        <form onSubmit={login} className="space-y-4">
          <h1 className="text-3xl font-bold text-gray-900">Sign In</h1>

          <AuthInput type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />

          <AuthInput type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

          <AuthButton>Sign In</AuthButton>

          <a href="/forgot" className="text-blue-600 text-sm">
            Forgot password?
          </a>
          <a href="/signup" className="text-gray-700 text-sm">
            Create an account
          </a>
        </form>
      </AuthCard>
    </div>
  );
}
