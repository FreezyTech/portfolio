"use client";

import Image from "next/image";
export default function Testimonials() {
  return (
    <section className="bg-[#0b1220] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Testimonials</h2>

        <div className="bg-[#111827] rounded-xl p-6 shadow-lg max-w-2xl">
          <div className="flex items-start gap-4 mb-6">
            <div className="relative w-14 h-14 rounded-full overflow-hidden">
              <Image
                src="/test/test.jpeg"
                alt="client"
                fill
                className="object-cover"
              />
            </div>
            <p className="text-gray-300 text-lg">
              shreya did amazing job on our website. Highly recommended!
            </p>
          </div>
          <div className="border-t border-white/10 pt-4 space-y-4">
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 rounded-full overflow-hidden">
                <Image
                  src="/test/sameer.jpeg"
                  alt="client"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h4 className="font-semibold">Sameer Tharu</h4>
                <p className="text-gray-400 text-sm">Full stack developer</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 rounded-full overflow-hidden">
                <Image
                  src="/test/roshan.jpeg"
                  alt="client"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h4 className="font-semibold">Roshan Gautam</h4>
                <p className="text-gray-400 text-sm"> anderiod Developer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}