import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { ContactForm } from "@/components/ui/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Grove Games for general inquiries, creative collaborations, or studio conversations.",
};

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Get in Touch"
      title="Start a Conversation"
      description="Whether you are a fellow creator, collaborator, or curious player, we would love to hear from you."
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-6 lg:col-span-4">
          <div className="rounded-lg border border-[#465A55]/70 bg-[#0D282E]/75 p-6">
            <p className="text-eyebrow">The Studio</p>
            <p className="mt-3 text-sm leading-relaxed text-[#C6CECA]">
              Grove Games is an independent game development studio based in
              India, focused on original worlds and lasting interactive
              experiences.
            </p>
            <Link
              href="/studio"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFB547] hover:text-[#FFD486]"
            >
              <span>Read Studio Overview</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-lg border border-[#465A55]/70 bg-[#0D282E]/50 p-6">
            <p className="text-eyebrow">Inquiries</p>
            <ul className="mt-3 space-y-2 text-sm text-[#C6CECA]">
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFB547]" />
                <span>Playable prototype feedback and testing notes</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFB547]" />
                <span>Creative collaborations, art, audio and writing</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFB547]" />
                <span>Press, showcase events and community conversations</span>
              </li>
            </ul>
            <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-relaxed text-[#8C9D9B]">
              Notes entered here stay locally in your browser while our public
              studio inbox backend is finalized.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="rounded-lg border border-[#465A55]/70 bg-[#0D282E]/55 p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </PageShell>
  );
}
