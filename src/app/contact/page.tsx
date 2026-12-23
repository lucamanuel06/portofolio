import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { EMAIL } from "@/lib/links";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <main className="shell grid gap-8 pt-12 lg:grid-cols-2 lg:gap-14 lg:pt-16">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight">Contact</h1>
        <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-muted-foreground">
          Have a project, a job or a question? Send me a message here, or email{" "}
          <a href={`mailto:${EMAIL}`} className="text-foreground underline underline-offset-4">{EMAIL}</a>.
        </p>
      </div>
      <Card>
        <CardContent className="pt-6">
          <ContactForm />
        </CardContent>
      </Card>
    </main>
  );
}
