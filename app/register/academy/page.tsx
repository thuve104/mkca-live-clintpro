"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export default function AcademyRegisterPage() {
  const [form, setForm] = useState({
    player_name: "", age: "", gender: "", school: "",
    parent_name: "", phone: "", email: "", experience: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const set = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const res = await fetch("/api/academy/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setSubmitted(true);
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Submission failed. Please try again.");
    }
    setSubmitting(false);
  };

  if (submitted) {
    return (
      <div className="light min-h-screen bg-white flex items-center justify-center px-4">
        <div className="glass-card border border-chess-700/50 p-8 md:p-12 max-w-md text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-check text-emerald-600 text-2xl"></i>
          </div>
          <h1 className="font-heading text-3xl font-bold uppercase text-chess-100 mb-3">Registration Submitted!</h1>
          <p className="text-slate-300 mb-2">
            Thank you for registering <span className="text-chess-accent">{form.player_name}</span> at MKCA.
          </p>
          <p className="text-slate-400 text-sm mb-6">We will contact you with further details about classes and schedule.</p>
          <Link href="/" className="bg-[#dd4522] text-white font-bold px-6 py-3  hover:bg-[#bd3513] transition-colors text-sm inline-flex items-center gap-2">
            <i className="fas fa-home"></i>Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="light bg-white">
      <PageHero over="Chess classes 2027" title="Academy registration" art="knights">
        <p>Join Magical Knight Chess Academy. Fill in the form and we will contact you about classes and schedule. Only the fields marked * are needed.</p>
      </PageHero>
      <div className="wrap max-w-3xl! py-12">
        <div className="glass-card p-6 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-base font-medium text-slate-200 mb-1.5">
                Player Name <span className="text-red-600">*</span>
              </label>
              <input type="text" value={form.player_name} onChange={(e) => set("player_name", e.target.value)}
                required placeholder="Full name of the player"
                className="w-full bg-chess-950 border border-chess-700  px-4 py-3.5 text-chess-100 placeholder-slate-500 focus:outline-none focus:border-chess-accent text-base" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-base font-medium text-slate-200 mb-1.5">Age</label>
                <input type="number" value={form.age} onChange={(e) => set("age", e.target.value)}
                  placeholder="e.g. 10" min="3" max="80"
                  className="w-full bg-chess-950 border border-chess-700  px-4 py-3.5 text-chess-100 placeholder-slate-500 focus:outline-none focus:border-chess-accent text-base" />
              </div>
              <div>
                <label className="block text-base font-medium text-slate-200 mb-1.5">Gender</label>
                <select value={form.gender} onChange={(e) => set("gender", e.target.value)}
                  className="w-full bg-chess-950 border border-chess-700  px-4 py-3.5 text-chess-100 focus:outline-none focus:border-chess-accent text-base">
                  <option value="">Select...</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-base font-medium text-slate-200 mb-1.5">School</label>
              <input type="text" value={form.school} onChange={(e) => set("school", e.target.value)}
                placeholder="School name"
                className="w-full bg-chess-950 border border-chess-700  px-4 py-3.5 text-chess-100 placeholder-slate-500 focus:outline-none focus:border-chess-accent text-base" />
            </div>

            <div>
              <label className="block text-base font-medium text-slate-200 mb-1.5">
                Parent/Guardian Name <span className="text-red-600">*</span>
              </label>
              <input type="text" value={form.parent_name} onChange={(e) => set("parent_name", e.target.value)}
                required placeholder="Parent or guardian full name"
                className="w-full bg-chess-950 border border-chess-700  px-4 py-3.5 text-chess-100 placeholder-slate-500 focus:outline-none focus:border-chess-accent text-base" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-base font-medium text-slate-200 mb-1.5">
                  Phone <span className="text-red-600">*</span>
                </label>
                <input type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)}
                  required placeholder="07X XXX XXXX"
                  className="w-full bg-chess-950 border border-chess-700  px-4 py-3.5 text-chess-100 placeholder-slate-500 focus:outline-none focus:border-chess-accent text-base" />
              </div>
              <div>
                <label className="block text-base font-medium text-slate-200 mb-1.5">Email</label>
                <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)}
                  placeholder="example@email.com"
                  className="w-full bg-chess-950 border border-chess-700  px-4 py-3.5 text-chess-100 placeholder-slate-500 focus:outline-none focus:border-chess-accent text-base" />
              </div>
            </div>

            <div>
              <label className="block text-base font-medium text-slate-200 mb-1.5">Chess Experience</label>
              <select value={form.experience} onChange={(e) => set("experience", e.target.value)}
                className="w-full bg-chess-950 border border-chess-700  px-4 py-3.5 text-chess-100 focus:outline-none focus:border-chess-accent text-base">
                <option value="">Select...</option>
                <option value="Beginner - Never played before">Beginner - Never played before</option>
                <option value="Beginner - Knows the rules">Beginner - Knows the rules</option>
                <option value="Intermediate - Plays regularly">Intermediate - Plays regularly</option>
                <option value="Advanced - Tournament player">Advanced - Tournament player</option>
                <option value="Rated Player (FIDE/ARIA)">Rated Player (FIDE/ARIA)</option>
              </select>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/30  px-4 py-3 text-red-600 text-sm">{error}</div>
            )}

            <button type="submit" disabled={submitting}
              className="w-full bg-[#dd4522] text-white font-bold py-4  hover:bg-[#bd3513] transition-colors disabled:opacity-50 text-lg">
              {submitting ? "Sending..." : "Send registration"}
            </button>
          </form>
        </div>

        <p className="text-center text-slate-400 text-xs mt-4">
          <Link href="/" className="hover:text-chess-accent transition-colors">
            <i className="fas fa-arrow-left mr-1"></i>Back to Home
          </Link>
        </p>
      </div>
    </main>
  );
}
