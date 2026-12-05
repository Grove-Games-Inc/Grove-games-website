"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

const inquiryTopics = [
  "General Studio Inquiry",
  "Creative Collaboration",
  "Press & Community",
  "Careers & Craft",
] as const;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(inquiryTopics[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-antique-gold/35 bg-deep-grove/35 p-8 sm:p-10"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-antique-gold"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <div>
            <p className="text-eyebrow">MESSAGE PREPARED</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-ivory-white">
              Thank you for reaching out, {name.trim()}.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
              This preview captures your note locally while Grove Games
              finalises its public inbox and backend delivery. No data was sent
              to a third-party service.
            </p>
            <button
              type="button"
              onClick={() => {
                setName("");
                setEmail("");
                setTopic(inquiryTopics[0]);
                setMessage("");
                setSubmitted(false);
              }}
              className="mt-6 inline-flex items-center justify-center rounded-full border border-border-sage/75 px-5 py-2 text-[11px] font-medium tracking-[0.18em] uppercase text-ivory-white transition-colors hover:border-antique-gold hover:text-antique-gold"
            >
              SEND ANOTHER NOTE
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {error && (
        <div
          id="contact-error"
          role="alert"
          className="border border-sindoor-red/70 bg-sindoor-red/15 px-4 py-3 text-sm text-heritage-ivory"
        >
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[11px] font-medium tracking-[0.18em] uppercase text-ivory-white/85"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-2.5 w-full border border-white/15 bg-surface-elevated px-4 py-3 text-sm text-ivory-white placeholder:text-muted-sage/70 transition-colors focus:border-antique-gold focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-[11px] font-medium tracking-[0.18em] uppercase text-ivory-white/85"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-2.5 w-full border border-white/15 bg-surface-elevated px-4 py-3 text-sm text-ivory-white placeholder:text-muted-sage/70 transition-colors focus:border-antique-gold focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="block text-[11px] font-medium tracking-[0.18em] uppercase text-ivory-white/85"
        >
          Topic
        </label>
        <select
          id="contact-topic"
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-2.5 w-full border border-white/15 bg-surface-elevated px-4 py-3 text-sm text-ivory-white transition-colors focus:border-antique-gold focus:outline-none"
        >
          {inquiryTopics.map((item) => (
            <option key={item} value={item} className="bg-forest-black text-ivory-white">
              {item}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[11px] font-medium tracking-[0.18em] uppercase text-ivory-white/85"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your inquiry or idea..."
          className="mt-2.5 w-full resize-y border border-white/15 bg-surface-elevated px-4 py-3 text-sm leading-relaxed text-ivory-white placeholder:text-muted-sage/70 transition-colors focus:border-antique-gold focus:outline-none"
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-antique-gold/75 px-7 py-2.5 text-[11px] font-medium tracking-[0.2em] uppercase text-ivory-white transition-colors duration-200 hover:border-antique-gold hover:bg-antique-gold hover:text-forest-black"
        >
          PREPARE MESSAGE
        </button>
      </div>
    </form>
  );
}
