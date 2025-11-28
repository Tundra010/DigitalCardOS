"use client";

import { useEffect, useState } from "react";
import Button from "@/components/Button";
import Link from "next/link";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

interface AuthFormProps {
  title: "Login" | "Sign Up";
  onSubmit?: (formData: { email: string; password: string }) => void;
}

export default function AuthForm({ title, onSubmit }: AuthFormProps) {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async () => {
    setLoading(true);
    setError("");

    if (title === "Sign Up") {
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      });
      if (error) {
        setLoading(false);
        return setError(error.message);
      }
      if (data.user) {
        const defaultUsername = data.user.email?.split("@")[0] || data.user.id.slice(0, 8);
        const { error: profileError } = await supabase
          .from("profiles")
          .insert({
            id: data.user.id,
            email: data.user.email,
            username: defaultUsername,
          })
          .select()
          .single();
        if (profileError) {
          setLoading(false);
          return setError(profileError.message);
        }
      }
      router.push("/dashboard");
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password,
      });
      if (error) {
        setLoading(false);
        return setError(error.message);
      }
      router.push("/dashboard");
    }

    setLoading(false);
    onSubmit?.(formData);
  };

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) router.push("/dashboard");
    });
  }, [router]);

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-md w-full bg-white/70 backdrop-blur-xl p-10 rounded-2xl shadow-card border border-white/50">
      <h2 className="text-3xl font-bold text-center text-[#0A1A2F] mb-6">{title}</h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-gray-700 mb-1">Email</label>
          <input
            type="email"
            required
            className="w-full p-3 rounded-xl border border-gray-300 focus:border-blue-400 outline-none"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Password</label>
          <input
            type="password"
            required
            className="w-full p-3 rounded-xl border border-gray-300 focus:border-blue-400 outline-none"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
        </div>

        <Button label={loading ? "Processing..." : title} variant="primary" className="w-full py-3 mt-6" />
        {error && <p className="text-red-500 text-center text-sm mt-3">{error}</p>}
      </form>

      <div className="text-center text-sm text-gray-600 mt-4">
        {title === "Login" ? (
          <>
            Don’t have an account?
            <Link href="/auth/sign-up" className="text-blue-600 ml-1">
              Sign Up
            </Link>
          </>
        ) : (
          <>
            Already a member?
            <Link href="/auth/login" className="text-blue-600 ml-1">
              Login
            </Link>
          </>
        )}
      </div>
    </motion.div>
  );
}
