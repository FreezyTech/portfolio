"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const getWhatsAppLink = () => {
    const text = `Hello, my name is ${form.name}%0AEmail: ${form.email}%0ASubject: ${form.subject}%0AMessage: ${form.message}`;
    return `https://wa.me/9779863167277?text=${text}`;
  };

  return (
    <section className="bg-[#0b1220] text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">Get In Touch</h2>
        <p className="text-gray-400 mb-8">Let&apos;s Work Together!</p>

        <div className="bg-[#111827] rounded-xl p-6 shadow-lg">
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              name="name"
              placeholder="Name"
              onChange={handleChange}
              className="bg-[#1f2937] border border-white/10 rounded-md px-4 py-3 outline-none text-white placeholder:text-gray-500"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              onChange={handleChange}
              className="bg-[#1f2937] border border-white/10 rounded-md px-4 py-3 outline-none text-white placeholder:text-gray-500"
            />
          </div>

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            onChange={handleChange}
            className="w-full bg-[#1f2937] border border-white/10 rounded-md px-4 py-3 outline-none text-white placeholder:text-gray-500 mb-4"
          />

          <textarea
            rows="5"
            name="message"
            placeholder="Message"
            onChange={handleChange}
            className="w-full bg-[#1f2937] border border-white/10 rounded-md px-4 py-3 outline-none text-white placeholder:text-gray-500 mb-4"
          ></textarea>

          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-red-500 px-6 py-3 rounded-md text-sm text-center hover:bg-red-600 transition"
          >
            Send Message
          </a>
        </div>
      </div>
    </section>
  );
}