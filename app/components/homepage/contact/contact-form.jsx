"use client";
import { isValidEmail } from "@/utils/check-email";
import { useState } from "react";
import { TbMailForward } from "react-icons/tb";

export default function ContactForm() {
  const [userInput, setUserInput] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState({ email: false, required: false });

  const updateField = (field, value) => setUserInput((current) => ({ ...current, [field]: value }));

  const handleSendWhatsApp = (event) => {
    event.preventDefault();
    const missing = !userInput.name.trim() || !userInput.email.trim() || !userInput.message.trim();
    const invalidEmail = !isValidEmail(userInput.email);
    setError({ required: missing, email: invalidEmail });
    if (missing || invalidEmail) return;

    const phoneNumber = "917891084443";
    const message = `Name: ${userInput.name}\nEmail: ${userInput.email}\nMessage: ${userInput.message}`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const fieldClass = "w-full rounded-xl border border-[#dfe5de] bg-[#fbfcfa] px-4 py-3 text-sm text-[#202522] outline-none transition-all placeholder:text-[#9aa39d] focus:border-[#78988b] focus:ring-4 focus:ring-[#52796f]/10";

  return (
    <form onSubmit={handleSendWhatsApp} className="surface-card p-6 sm:p-8">
      <h3 className="text-xl font-bold text-[#202522]">Send a message</h3>
      <p className="mt-2 text-sm leading-6 text-[#66716b]">Fill in the details below and continue the conversation on WhatsApp.</p>
      <div className="mt-6 grid gap-4">
        <label className="grid gap-2 text-sm font-semibold text-[#3d4841]">Your name
          <input className={fieldClass} type="text" maxLength={100} autoComplete="name" placeholder="Enter your name" value={userInput.name} onChange={(e) => updateField("name", e.target.value)} />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-[#3d4841]">Email address
          <input className={fieldClass} type="email" maxLength={100} autoComplete="email" placeholder="you@example.com" value={userInput.email} onChange={(e) => { updateField("email", e.target.value); setError((current) => ({ ...current, email: false })); }} />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-[#3d4841]">Message
          <textarea className={fieldClass} rows={4} maxLength={500} placeholder="Tell me a little about what you have in mind..." value={userInput.message} onChange={(e) => updateField("message", e.target.value)} />
        </label>
      </div>
      {error.required && <p className="mt-3 text-xs font-medium text-red-600">Please complete all fields.</p>}
      {error.email && <p className="mt-3 text-xs font-medium text-red-600">Please enter a valid email address.</p>}
      <button type="submit" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#52796f] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3f665c]">
        Send via WhatsApp <TbMailForward size={18} />
      </button>
    </form>
  );
}
