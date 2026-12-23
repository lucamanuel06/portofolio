import type { Metadata } from "next";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <main className="shell pt-12 sm:pt-20">
      <h1 className="title">Contact</h1>
      <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2">
        <p className="max-w-[40ch] text-xl leading-relaxed">
          Have a project, a job or a question? Send me a message here, or email{" "}
          <a href="mailto:info@lucamanuel.dev" className="link">info@lucamanuel.dev</a>.
        </p>
        <ContactForm />
      </div>
    </main>
  );
}
