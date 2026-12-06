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
        className="rounded-md border border-[#FFB547]/45 bg-[#041419] p-6 sm:p-8"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-[#FFB547]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <div>
            <p className="text-eyebrow">Message Prepared</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#F5E6CF]">
              Thank you for reaching out, {name.trim()}.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#C6CECA] sm:text-base">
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
              className="mt-6 inline-flex items-center justify-center rounded-md border border-[#465A55] bg-[#0D282E] px-4 py-2 text-xs font-semibold text-[#F5E6CF] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
            >
              Send Another Note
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
          className="rounded-md border border-sindoor-red/70 bg-sindoor-red/15 px-4 py-3 text-sm text-[#F5E6CF]"
        >
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-medium text-[#C6CECA]"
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
            className="mt-2 w-full rounded-md border border-[#465A55] bg-[#041419] px-4 py-2.5 text-sm text-[#F5E6CF] placeholder:text-[#8C9D9B] transition-colors focus:border-[#FFB547] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-medium text-[#C6CECA]"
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
            className="mt-2 w-full rounded-md border border-[#465A55] bg-[#041419] px-4 py-2.5 text-sm text-[#F5E6CF] placeholder:text-[#8C9D9B] transition-colors focus:border-[#FFB547] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="block text-xs font-medium text-[#C6CECA]"
        >
          Topic
        </label>
        <select
          id="contact-topic"
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-2 w-full rounded-md border border-[#465A55] bg-[#041419] px-4 py-2.5 text-sm text-[#F5E6CF] transition-colors focus:border-[#FFB547] focus:outline-none"
        >
          {inquiryTopics.map((item) => (
            <option key={item} value={item} className="bg-[#061B22] text-[#F5E6CF]">
              {item}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-medium text-[#C6CECA]"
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
          className="mt-2 w-full resize-y rounded-md border border-[#465A55] bg-[#041419] px-4 py-2.5 text-sm leading-relaxed text-[#F5E6CF] placeholder:text-[#8C9D9B] transition-colors focus:border-[#FFB547] focus:outline-none"
        />
      </div>

      <div className="pt-1">
        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#FFB547] px-6 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#061B22] transition-colors duration-200 hover:bg-[#FFD486]"
        >
          Prepare Message
        </button>
      </div>
    </form>
  );
}
