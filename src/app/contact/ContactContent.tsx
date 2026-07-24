"use client";

import { useState } from "react";
import { MapPin, Mail, Clock, Send, FileText } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { FadeUp, TiltCard } from "@/components/animations";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function ContactContent() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Office Address",
      content: (
        <>
          {SITE_CONFIG.address.line1},<br />
          {SITE_CONFIG.address.line2},<br />
          {SITE_CONFIG.address.city},<br />
          {SITE_CONFIG.address.country}
        </>
      ),
    },
    {
      icon: Mail,
      title: "Email",
      content: SITE_CONFIG.email,
      href: `mailto:${SITE_CONFIG.email}`,
    },
    {
      icon: FileText,
      title: "Company Registration",
      content: (
        <>
          Reg. No: {SITE_CONFIG.registrationNo}<br />
          CIN: {SITE_CONFIG.cin}
        </>
      ),
    },
    {
      icon: Clock,
      title: "Business Hours",
      content: "Mon - Fri: 9:00 AM - 5:30 PM GMT",
    },
  ];

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <FadeUp direction="left">
            <TiltCard className="glass rounded-2xl p-8 md:p-10 glow-border">
              <h2 className="heading-md text-white mb-8">Send Us a Message</h2>
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-gold" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-white mb-2">Message Sent!</h3>
                  <p className="text-gray-400">Thank you for reaching out. We&apos;ll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="mt-2"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="mt-2"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <Label htmlFor="company">Company</Label>
                      <Input
                        id="company"
                        value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                        className="mt-2"
                        placeholder="Company Name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className="mt-2"
                        placeholder="+44 20 1234 5678"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="mt-2 flex w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-gray-500 backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/30 focus-visible:border-gold/30 resize-none"
                      placeholder="Tell us about your requirements..."
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full group">
                    Send Message
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
              )}
            </TiltCard>
          </FadeUp>

          <div className="space-y-6">
            {contactInfo.map((info, i) => (
              <FadeUp key={info.title} delay={i * 0.1} direction="right">
                <div className="glass rounded-xl p-6 flex items-start gap-4 glass-hover">
                  <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                    <info.icon className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-white mb-1">{info.title}</h3>
                    {info.href ? (
                      <a href={info.href} className="text-gray-400 text-sm hover:text-gold transition-colors" data-cursor-hover>
                        {info.content}
                      </a>
                    ) : (
                      <div className="text-gray-400 text-sm leading-relaxed">{info.content}</div>
                    )}
                  </div>
                </div>
              </FadeUp>
            ))}

            <FadeUp delay={0.4}>
              <div className="rounded-2xl overflow-hidden aspect-video glass">
                <iframe
                  src="https://maps.google.com/maps?q=42+Kingsway+Holborn+London+WC2B+6EX&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="NexOre Global Trading Office Location"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
