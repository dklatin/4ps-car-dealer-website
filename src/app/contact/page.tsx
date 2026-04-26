"use client";

import { useState, FormEvent } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  MessageCircle,
} from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="gradient-bg text-white py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl font-bold">Contact Us</h1>
            <p className="text-primary-200 mt-2 text-lg">
              Get in touch with us for any queries about buying, selling, or
              importing vehicles
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-primary-900">
                Get In Touch
              </h2>
              <p className="text-gray-600">
                Visit our showroom or reach out through any of the following
                channels. We&apos;re here to help!
              </p>

              <div className="space-y-4">
                {[
                  {
                    icon: MapPin,
                    title: "Visit Us",
                    lines: ["Main Office, GT Road", "Lahore, Punjab, Pakistan"],
                  },
                  {
                    icon: Phone,
                    title: "Call Us",
                    lines: ["+92 300 000 0000", "+92 42 0000 0000"],
                  },
                  {
                    icon: Mail,
                    title: "Email Us",
                    lines: [
                      "info@4pscardealer.com",
                      "sales@4pscardealer.com",
                    ],
                  },
                  {
                    icon: Clock,
                    title: "Business Hours",
                    lines: [
                      "Mon - Sat: 10:00 AM - 8:00 PM",
                      "Sunday: 12:00 PM - 6:00 PM",
                    ],
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100"
                  >
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <item.icon size={22} className="text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary-900">
                        {item.title}
                      </h3>
                      {item.lines.map((line) => (
                        <p key={line} className="text-sm text-gray-600">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp */}
              <a
                href="https://wa.me/923000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 bg-green-50 rounded-xl border border-green-200 hover:bg-green-100 transition-colors"
              >
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                  <MessageCircle size={22} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-green-800">
                    Chat on WhatsApp
                  </h3>
                  <p className="text-sm text-green-600">
                    Quick responses on WhatsApp
                  </p>
                </div>
              </a>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              {sent ? (
                <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-100">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="text-green-600" size={32} />
                  </div>
                  <h2 className="text-2xl font-bold text-primary-900">
                    Message Sent!
                  </h2>
                  <p className="text-gray-600 mt-2">
                    We&apos;ll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="btn-primary mt-6"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100"
                >
                  <h2 className="text-2xl font-bold text-primary-900 mb-6">
                    Send Us a Message
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        className="input-field"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        className="input-field"
                        placeholder="+92 300 0000000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        className="input-field"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subject *
                      </label>
                      <select required className="input-field">
                        <option value="">Select Subject</option>
                        <option value="buy">I want to buy a car</option>
                        <option value="sell">I want to sell my car</option>
                        <option value="import">Car import inquiry</option>
                        <option value="export">Car export inquiry</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={5}
                        className="input-field"
                        placeholder="Tell us how we can help you..."
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="btn-primary flex items-center gap-2 mt-6"
                  >
                    <Send size={18} />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="mt-16 bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
            <div className="h-[400px] bg-gray-200 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={48} className="mx-auto text-gray-400 mb-3" />
                <p className="text-gray-500 font-medium">
                  4P&apos;s Car Dealer - Main Showroom
                </p>
                <p className="text-sm text-gray-400">
                  GT Road, Lahore, Pakistan
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
