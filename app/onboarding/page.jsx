"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabaseClient";
import StepWelcome from "../components/onboarding/StepWelcome";
import StepPhoto from "../components/onboarding/StepPhoto";
import StepName from "../components/onboarding/StepName";
import StepButtons from "../components/onboarding/StepButtons";
import StepServices from "../components/onboarding/StepServices";
import StepTheme from "../components/onboarding/StepTheme";
import StepUsername from "../components/onboarding/StepUsername";
import StepPublish from "../components/onboarding/StepPublish";

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState(null);
  const totalSteps = 8;

  async function loadProfile() {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;
    const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single();
    setProfile(data);
  }

  useEffect(() => {
    loadProfile();
  }, []);

  const steps = [
    <StepWelcome next={() => setStep(step + 1)} key={0} />,
    <StepPhoto next={() => setStep(step + 1)} back={() => setStep(step - 1)} key={1} />,
    <StepName next={() => setStep(step + 1)} back={() => setStep(step - 1)} key={2} />,
    <StepButtons next={() => setStep(step + 1)} back={() => setStep(step - 1)} key={3} />,
    <StepServices next={() => setStep(step + 1)} back={() => setStep(step - 1)} key={4} />,
    <StepTheme next={() => setStep(step + 1)} back={() => setStep(step - 1)} key={5} />,
    <StepUsername next={() => setStep(step + 1)} back={() => setStep(step - 1)} key={6} />,
    <StepPublish back={() => setStep(step - 1)} key={7} />,
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16 bg-gradient-to-br from-blue-100 to-white dark:from-black dark:to-gray-900">
      <div className="w-full max-w-3xl mb-12">
        <div className="h-3 bg-gray-300/30 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-400 to-cyan-300 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((step + 1) / totalSteps) * 100}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>

      <div className="w-full max-w-3xl frost-card border border-white/20 rounded-3xl p-10 shadow-xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.35 }}
          >
            {steps[step]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
