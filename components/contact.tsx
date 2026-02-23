"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Instagram, Send, PhoneCall, MessageCircle } from "lucide-react";

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/send-mail", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: formData.email,
          subject: formData.subject,
          text: formData.message,
          name: formData.name,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to send message");

      alert("Thank you for your message! I'll get back to you soon.");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again later.");
    } finally {
      setLoading(false); // ✅ fixed
    }
  };

  return (
    <section id="contact" className="py-24 px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">
              Contact
            </p>

            <h2 className="font-serif text-3xl md:text-4xl font-medium mb-6">
              Let's Create Something Beautiful
            </h2>

            {/* ✅ UPDATED BUSINESS MESSAGE */}
            <p className="text-muted-foreground leading-relaxed mb-10">
              Share your ideas and get custom portraits, oil paintings, sketches,
              watercolors, wall murals and more.  
              For personal or business artwork, feel free to reach out.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">poornanand300@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <PhoneCall className="w-5 h-5" />
                <div>
                  <p className="text-sm text-muted-foreground">Mobile</p>
                  <p className="font-medium">+91 99630 84896</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <MapPin className="w-5 h-5" />
                <div>
                  <p className="text-sm text-muted-foreground">Address</p>
                  <p className="font-medium">
                    Sai Mahadev Nagar, Parvathapur, Medipally, Hyderabad
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Instagram className="w-5 h-5" />
                <div>
                  <p className="text-sm text-muted-foreground">Instagram</p>
                  <p className="font-medium">Poornanand.v</p>
                </div>
              </div>

              {/* ✅ WHATSAPP BUTTON */}
              <a
                href="https://wa.me/919963084896"
                target="_blank"
                className="inline-flex items-center gap-2 mt-4 px-5 py-3 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 transition"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-background p-8 rounded-lg border border-border">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e)=>setFormData({...formData,name:e.target.value})}
                  required
                />
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e)=>setFormData({...formData,email:e.target.value})}
                  required
                />
              </div>

              <Input
                placeholder="Commission inquiry, Purchase, etc."
                value={formData.subject}
                onChange={(e)=>setFormData({...formData,subject:e.target.value})}
                required
              />

              <Textarea
                placeholder="Tell me about your project or inquiry..."
                rows={5}
                value={formData.message}
                onChange={(e)=>setFormData({...formData,message:e.target.value})}
                required
              />

              <Button type="submit" className="w-full" size="lg" disabled={loading}>
                {loading ? "Sending..." : "Send Message"}
                <Send className="ml-2 h-4 w-4" />
              </Button>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}