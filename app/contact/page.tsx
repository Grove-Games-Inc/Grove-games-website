import type { Metadata } from "next";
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
      eyebrow="GET IN TOUCH"
      title="Start a Conversation"
      description="Whether you are a fellow creator, collaborator, or curious player, we would love to hear from you."
    >
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-4">
          <div>
            <p className="text-eyebrow">STUDIO</p>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              Grove Games is an independent game development studio based in
              India, focused on original worlds and lasting interactive
              experiences.
            </p>
          </div>

          <div className="border-t border-white/10 pt-8">
            <p className="text-eyebrow">INQUIRIES</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-sage">
              Use the form to prepare a note for our team. Official studio
              contact channels and social profiles will be published here once
              confirmed.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ContactForm />
        </div>
      </div>
    </PageShell>
  );
}
