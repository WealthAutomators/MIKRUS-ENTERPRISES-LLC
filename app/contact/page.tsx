"use client";

import { useState } from "react";
import { businessAddress } from "@/data/business-address";
import { company } from "@/data/company";
import { PageHero } from "@/components/ui/page-layout";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Clock, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        title="Contact"
        description="Questions about an order or a piece in the shop? Write to us. We answer as a small retailer does."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <Container className="pb-20">
        <div className="grid gap-12 py-12 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl">Get in touch</h2>
            <p className="mt-3 text-muted-foreground">
              We typically respond within one business day. For order-related inquiries,
              please include your order number.
            </p>

            <div className="mt-10 space-y-6">
              {[
                { icon: Mail, label: "Email", value: company.email },
                {
                  icon: MapPin,
                  label: "Address",
                  value: `${businessAddress.street}, ${businessAddress.city}, ${businessAddress.state} ${businessAddress.zip}`,
                },
                { icon: Clock, label: "Hours", value: company.hours },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-border">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
                    <p className="mt-1 text-sm">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-border bg-card p-6 md:p-8">
            <h2 className="font-serif text-3xl">Write to the shop</h2>

            {submitted ? (
              <div className="mt-6 flex flex-col items-center py-8 text-center">
                <CheckCircle className="h-10 w-10 text-sage" />
                <p className="mt-4 font-serif text-2xl">Message sent</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Thank you. We will get back to you within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" required className="mt-1.5" placeholder="Your name" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" required className="mt-1.5" placeholder="you@email.com" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" required className="mt-1.5" placeholder="How can we help?" />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" required className="mt-1.5" placeholder="Tell us more..." rows={5} />
                </div>
                <Button type="submit" size="lg">
                  Send message
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </>
  );
}
