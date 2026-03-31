"use client";

import Image from "next/image";
export default function Hero() {
  return (
    <section className="h-screen bg-gradient-to-r from-[#0f172a] via-[#111827] to-[#1f2937] flex items-center justify-center relative">
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-10 items-center px-6 md:px-16">
        {/* LEFT IMAGE */}
        <div className="flex justify-center md:justify-start">
          <div className="relative w-[280px] h-[280px] md:w-[350px] md:h-[350px]">
            <Image
              src="/shreya.png"
              alt="profile"
              fill
              className="object-cover rounded-lg shadow-xl"
            />
          </div>
        </div>
        {/* RIGHT TEXT */}
        <div className="text-center md:text-left text-white">
          <p className="text-gray-400 mb-2">Hello, I'm</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            Shreya Subedi.
          </h1>
          <p className="text-gray-400 mb-6">
         Android Anderiod Developer  & Front-end  Developer
          </p>

          <div className="flex gap-4 justify-center md:justify-start">
            <a href="Download" Download>
  <button className="bg-blue-500 px-5 py-2 rounded-md text-sm hover:bg-blue-600 transition">
    Download CV
  </button>
</a>
<button
  onClick={() => (window.location.href = "shreyasubedi48@gmailcom")}
  className="bg-red-500 px-5 py-2 rounded-md text-sm hover:bg-red-600 transition"
>
  Contact Me
</button>
          </div>
        </div>
      </div>
    </section>
  );
}