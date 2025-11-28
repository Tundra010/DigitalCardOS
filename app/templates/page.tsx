"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { templates } from "@/data/templates";
import { supabase } from "@/lib/supabase";

export default function TemplateMarketplace() {
  const [plan, setPlan] = useState<string>("Free");

  useEffect(() => {
    supabase
      .auth.getUser()
      .then(async ({ data: { user } }) => {
        if (!user) return;
        const { data: profile } = await supabase.from("profiles").select("plan").eq("id", user.id).single();
        setPlan(profile?.plan || "Free");
      })
      .catch(() => setPlan("Free"));
  }, []);

  const isProOrBusiness = ["pro", "business"].includes(plan?.toLowerCase());

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eef3fb] via-[#f9fbff] to-[#e4ebf5] px-4 pb-24 pt-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 space-y-3">
          <h1 className="text-4xl font-bold text-gray-900">Template Marketplace</h1>
          <p className="text-gray-500">Choose a design — customize in one click.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => {
            const isPro = template.tier === "pro";
            const locked = isPro && !isProOrBusiness;
            return (
              <div
                key={template.id}
                className="bg-white/70 backdrop-blur-2xl border border-white/60 shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition"
              >
                <div className="relative w-full h-48">
                  <Image src={template.previewImage} alt={template.name} fill className="object-cover" />
                  <div className="absolute top-3 right-3 px-3 py-1 text-xs rounded-full bg-white/80 shadow">
                    {template.industry}
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{template.name}</h3>
                      <p className="text-sm text-gray-500">{template.industry}</p>
                    </div>
                    <span
                      className={`px-3 py-1 text-xs rounded-full ${
                        isPro ? "bg-purple-100 text-purple-700" : "bg-green-100 text-green-700"
                      }`}
                    >
                      {isPro ? "PRO" : "FREE"}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <Link
                      href={`/templates/preview?id=${template.id}`}
                      className="flex-1 py-2 border border-gray-200 rounded-lg text-gray-700 hover:bg-white transition text-center"
                    >
                      Preview
                    </Link>

                    {locked ? (
                      <button
                        className="flex-1 py-2 bg-gray-300 text-white rounded-lg cursor-not-allowed"
                        onClick={() => (window.location.href = "/upgrade-required")}
                      >
                        Unlock with Pro ⭐
                      </button>
                    ) : (
                      <Link
                        href={`/dashboard/cards/create?template=${template.id}`}
                        className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center"
                      >
                        Use Template
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
