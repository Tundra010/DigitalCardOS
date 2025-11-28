"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { aiPrompts } from "@/lib/aiPrompts";

export default function EditorPanel({
  loading,
  userId,
  profile,
  setProfile,
  actions,
  setActions,
  services,
  setServices,
  theme,
  setTheme,
  refresh,
}) {
  const [tab, setTab] = useState("profile");
  const [promptMessage, setPromptMessage] = useState("");

  const promptValues = {
    name: profile?.name || "NAME_HERE",
    industry: profile?.title || "INDUSTRY_HERE",
    phone: profile?.phone || "PHONE_NUMBER",
    website: profile?.website || "https://example.com",
    keywords: profile?.bio || "premium, trusted, friendly",
  };

  function fillTemplate(template, values) {
    return template.replace(/{{(.*?)}}/g, (_, key) => values[key.trim()] ?? `{{${key}}}`);
  }

  async function handlePromptCopy(template, values = promptValues) {
    const filled = fillTemplate(template, values);
    await navigator.clipboard.writeText(filled);
    setPromptMessage("Prompt copied to clipboard");
    setTimeout(() => setPromptMessage(""), 2500);
  }

  if (loading) {
    return (
      <div className="flex-1 frost-card rounded-3xl p-10 border border-white/30 shadow-xl flex items-center justify-center text-gray-600 dark:text-gray-300">
        Loading your dashboard...
      </div>
    );
  }

  return (
    <div className="flex-1 frost-card rounded-3xl p-10 border border-white/30 shadow-xl overflow-auto space-y-8">
      <div className="flex flex-wrap items-center gap-4 justify-between">
        <button
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-neon text-white glow"
          onClick={() =>
            handlePromptCopy(aiPrompts.fullCard, {
              ...promptValues,
              name: profile?.name || "Your Name",
              industry: profile?.title || "Your Industry",
            })
          }
        >
          🔥 Auto-Build My Entire Card
        </button>
        {promptMessage && <span className="text-sm text-neon">{promptMessage}</span>}
      </div>

      <EditorTabs tab={tab} setTab={setTab} />

      {tab === "profile" && (
        <ProfileEditor
          userId={userId}
          profile={profile}
          setProfile={setProfile}
          onPromptCopy={handlePromptCopy}
          promptValues={promptValues}
        />
      )}
      {tab === "actions" && (
        <ActionsEditor
          userId={userId}
          actions={actions}
          setActions={setActions}
          profile={profile}
        />
      )}
      {tab === "services" && (
        <ServicesEditor
          userId={userId}
          services={services}
          setServices={setServices}
          onPromptCopy={handlePromptCopy}
          promptValues={promptValues}
        />
      )}
      {tab === "theme" && (
        <ThemeEditor
          userId={userId}
          theme={theme}
          setTheme={setTheme}
          onPromptCopy={handlePromptCopy}
          promptValues={promptValues}
        />
      )}
      {tab === "leads" && <LeadsPanel refresh={refresh} />}
      {tab === "settings" && <SettingsPanel />}
    </div>
  );
}

function EditorTabs({ tab, setTab }) {
  const tabs = ["profile", "actions", "services", "theme", "leads", "settings"];

  return (
    <div className="flex gap-3 flex-wrap">
      {tabs.map((t) => (
        <button
          key={t}
          onClick={() => setTab(t)}
          className={`px-4 py-2 rounded-xl capitalize ${
            tab === t ? "bg-neon text-white glow" : "frost-card text-gray-700 dark:text-gray-300"
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

function ProfileEditor({ userId, profile, setProfile, onPromptCopy, promptValues }) {
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    title: "",
    bio: "",
    phone: "",
    website: "",
    booking: "",
    photo_url: "",
    username: "",
  });

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name ?? "",
        title: profile.title ?? "",
        bio: profile.bio ?? "",
        phone: profile.phone ?? "",
        website: profile.website ?? "",
        booking: profile.booking ?? "",
        photo_url: profile.photo_url ?? "",
        username: profile.username ?? "",
      });
    }
  }, [profile]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSave() {
    if (!userId) return;
    setSaving(true);
    const payload = { id: userId, ...form };
    const { data, error } = await supabase.from("profiles").upsert(payload).select().single();
    if (!error) {
      setProfile(data);
    }
    setSaving(false);
  }

  return (
    <div>
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <h2 className="text-2xl font-bold dark:text-white">Profile</h2>
        <div className="flex flex-wrap gap-2 text-sm">
          <AIButton label="✨ Generate Bio" onClick={() => onPromptCopy(aiPrompts.bio, promptValues)} />
          <AIButton label="✨ Suggest Title" onClick={() => onPromptCopy(aiPrompts.fullCard, promptValues)} />
          <AIButton label="✨ Suggest Username" onClick={() => onPromptCopy(aiPrompts.username, promptValues)} />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Full Name" className="input" />
        <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="Title / Industry" className="input" />
        <textarea name="bio" value={form.bio} onChange={handleChange} placeholder="Short bio..." className="input" rows={3} />
        <input type="text" name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number" className="input" />
        <input type="text" name="website" value={form.website} onChange={handleChange} placeholder="Website URL" className="input" />
        <input type="text" name="booking" value={form.booking} onChange={handleChange} placeholder="Booking Link" className="input" />
        <input type="text" name="photo_url" value={form.photo_url} onChange={handleChange} placeholder="Photo URL" className="input" />
        <input type="text" name="username" value={form.username} onChange={handleChange} placeholder="Public Username" className="input" />

        <button
          className="mt-2 px-6 py-3 bg-neon text-white rounded-xl glow self-start disabled:opacity-60"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? "Saving..." : "Save Profile"}
        </button>
      </div>
    </div>
  );
}

function ActionsEditor({ userId, actions, setActions, profile }) {
  const [form, setForm] = useState({ type: "call", label: "Call", value: "" });
  const [submitting, setSubmitting] = useState(false);
  const [autoMessage, setAutoMessage] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function addAction() {
    if (!form.value || !userId) return;
    setSubmitting(true);
    const { data, error } = await supabase
      .from("actions")
      .insert({ user_id: userId, type: form.type, label: form.label, value: form.value })
      .select()
      .single();
    if (!error && data) {
      setActions((prev) => [...prev, data]);
      setForm({ type: "call", label: "Call", value: "" });
    }
    setSubmitting(false);
  }

  async function autoDetectButtons() {
    if (!userId) return;
    const inserts = [];
    if (profile?.phone && !actions.some((a) => a.type === "call")) {
      inserts.push({
        user_id: userId,
        type: "call",
        label: "Call",
        value: profile.phone.startsWith("tel:") ? profile.phone : `tel:${profile.phone}`,
      });
    }
    if (profile?.website && !actions.some((a) => a.type === "website")) {
      inserts.push({
        user_id: userId,
        type: "website",
        label: "Website",
        value: profile.website,
      });
    }
    if (!inserts.length) {
      setAutoMessage("No new buttons to add");
      setTimeout(() => setAutoMessage(""), 2000);
      return;
    }
    setSubmitting(true);
    const { data, error } = await supabase.from("actions").insert(inserts).select();
    if (!error && data) {
      setActions((prev) => [...prev, ...data]);
      setAutoMessage("Buttons added");
      setTimeout(() => setAutoMessage(""), 2000);
    }
    setSubmitting(false);
  }

  async function deleteAction(id) {
    await supabase.from("actions").delete().eq("id", id);
    setActions((prev) => prev.filter((action) => action.id !== id));
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
        <h2 className="text-2xl font-bold dark:text-white">Buttons</h2>
        <div className="flex items-center gap-3 flex-wrap text-sm">
          <button
            className="px-4 py-2 rounded-xl frost-card border border-white/20 disabled:opacity-60"
            onClick={autoDetectButtons}
            disabled={submitting}
          >
            ✨ Auto-Detect Buttons
          </button>
          {autoMessage && <span className="text-neon">{autoMessage}</span>}
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <select name="type" onChange={handleChange} value={form.type} className="input">
            <option value="call">Call</option>
            <option value="book">Book</option>
            <option value="chat">Chat</option>
            <option value="website">Website</option>
          </select>
          <input name="label" value={form.label} onChange={handleChange} placeholder="Button Label" className="input" />
        </div>
        <input
          name="value"
          value={form.value}
          onChange={handleChange}
          placeholder="Destination (tel:, https://, etc.)"
          className="input"
        />
        <button
          className="px-5 py-3 bg-neon text-white rounded-xl glow disabled:opacity-60"
          onClick={addAction}
          disabled={submitting}
        >
          {submitting ? "Adding..." : "Add Button"}
        </button>
      </div>

      <div className="mt-6 space-y-3">
        {actions.map((action) => (
          <div key={action.id} className="flex justify-between items-center frost-card rounded-xl p-3 border border-white/20">
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">{action.label}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{action.value}</p>
            </div>
            <button className="text-red-500 text-sm" onClick={() => deleteAction(action.id)}>
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ServicesEditor({ userId, services, setServices, onPromptCopy, promptValues }) {
  const initial = { title: "", price: "", description: "" };
  const [form, setForm] = useState(initial);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function addService() {
    if (!form.title || !userId) return;
    setSubmitting(true);
    const { data, error } = await supabase
      .from("services")
      .insert({ user_id: userId, title: form.title, price: form.price, description: form.description })
      .select()
      .single();
    if (!error && data) {
      setServices((prev) => [...prev, data]);
      setForm(initial);
    }
    setSubmitting(false);
  }

  async function deleteService(id) {
    await supabase.from("services").delete().eq("id", id);
    setServices((prev) => prev.filter((service) => service.id !== id));
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
        <h2 className="text-2xl font-bold dark:text-white">Services</h2>
        <AIButton label="✨ Generate Services" onClick={() => onPromptCopy(aiPrompts.services, promptValues)} />
      </div>

      <div className="space-y-4">
        <input name="title" value={form.title} onChange={handleChange} placeholder="Service Name" className="input" />
        <input name="price" value={form.price} onChange={handleChange} placeholder="Price" className="input" />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          className="input"
          rows={3}
        />

        <button
          className="px-5 py-3 bg-neon text-white rounded-xl glow disabled:opacity-60"
          onClick={addService}
          disabled={submitting}
        >
          {submitting ? "Saving..." : "Add Service"}
        </button>
      </div>

      <div className="mt-6 space-y-3">
        {services.map((service) => (
          <div key={service.id} className="frost-card rounded-xl p-4 border border-white/20 flex justify-between gap-4">
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">{service.title}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{service.price}</p>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{service.description}</p>
            </div>
            <button className="text-red-500 text-sm" onClick={() => deleteService(service.id)}>
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ThemeEditor({ userId, theme, setTheme, onPromptCopy, promptValues }) {
  const [saving, setSaving] = useState(false);
  const options = [
    { key: "frost", label: "Frost Light", className: "px-6 py-3 frost-card rounded-xl" },
    { key: "neon", label: "Neon Dark", className: "px-6 py-3 bg-black text-white rounded-xl border border-neon" },
    {
      key: "hybrid",
      label: "Hybrid",
      className: "px-6 py-3 bg-gradient-to-r from-blue-400 to-purple-500 text-white rounded-xl",
    },
  ];

  async function saveTheme(selected) {
    if (!userId) return;
    setSaving(true);
    const payload = {
      user_id: userId,
      theme: selected,
      accent: selected === "neon" ? "#35c9ff" : "#ffffff",
    };
    if (theme?.id) payload.id = theme.id;
    const { data, error } = await supabase.from("themes").upsert(payload).select().single();
    if (!error) {
      setTheme(data);
    }
    setSaving(false);
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
        <h2 className="text-2xl font-bold dark:text-white">Theme</h2>
        <AIButton label="✨ Auto-Design Theme" onClick={() => onPromptCopy(aiPrompts.branding, promptValues)} />
      </div>

      <div className="flex gap-4 flex-wrap">
        {options.map((option) => (
          <button
            key={option.key}
            className={`${option.className} ${theme?.theme === option.key ? "ring-2 ring-neon" : ""} disabled:opacity-60`}
            onClick={() => saveTheme(option.key)}
            disabled={saving}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function LeadsPanel({ refresh }) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 dark:text-white">Leads</h2>
      <p className="text-gray-600 dark:text-gray-400">
        Leads submitted through your public card appear in the dedicated Leads tab. Share your card to start collecting prospects.
      </p>
      <button className="mt-6 px-6 py-3 rounded-xl bg-neon text-white glow" onClick={refresh}>
        Refresh Data
      </button>
    </div>
  );
}

function SettingsPanel() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 dark:text-white">Settings</h2>
      <button className="px-6 py-3 bg-red-500 text-white rounded-xl">Delete Account</button>
    </div>
  );
}

function AIButton({ label, onClick }) {
  return (
    <button className="px-4 py-2 rounded-xl frost-card border border-white/20 text-sm" onClick={onClick}>
      {label}
    </button>
  );
}
