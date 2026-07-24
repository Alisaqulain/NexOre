"use client";

import { useState } from "react";
import { FadeUp } from "@/components/ui/simple-motion";
import { GlobalMap } from "@/components/sections/GlobalMap";

/** Shared contact section — reused on every page before the footer. */
export function ContactSection() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-[#111111] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <FadeUp className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white uppercase tracking-wide">
            Contact
          </h2>
        </FadeUp>

        <FadeUp delay={100}>
          <div className="max-w-3xl mx-auto">
            {submitted ? (
              <p className="text-center text-gray-300 py-12">
                Thank you for your message. We will be in touch shortly.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm text-gray-400 mb-1">
                      First Name
                    </label>
                    <input
                      id="firstName"
                      required
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                      className="w-full h-11 px-4 bg-black border border-white/20 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm text-gray-400 mb-1">
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      required
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                      className="w-full h-11 px-4 bg-black border border-white/20 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm text-gray-400 mb-1">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full h-11 px-4 bg-black border border-white/20 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm text-gray-400 mb-1">
                    Subject
                  </label>
                  <input
                    id="subject"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full h-11 px-4 bg-black border border-white/20 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm text-gray-400 mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 bg-black border border-white/20 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-10 py-3 bg-gold text-black font-heading font-semibold text-sm uppercase tracking-wider hover:bg-gold-light transition-colors duration-200"
                >
                  Submit
                </button>
              </form>
            )}
          </div>
        </FadeUp>
      </div>

      {/* Full-width panoramic map strip — matches reference aspect ratio */}
      <FadeUp delay={200} className="mt-16 md:mt-20">
        <div className="w-screen relative left-1/2 -translate-x-1/2 border-t border-b border-white/10">
          <div className="w-full h-[220px] sm:h-[260px] md:h-[300px]">
            <GlobalMap />
          </div>
        </div>
      </FadeUp>
    </section>
  );
}
