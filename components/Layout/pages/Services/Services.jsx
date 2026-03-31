"use client";

const services = [
  {
    title: "Front-End Development",
    desc: "Building responsive and modern web interfaces using React, Next.js, and Tailwind CSS.",
    color: "bg-purple-500 hover:bg-purple-600",
  },
  {
    title: "Android Development",
    desc: "Creating high-performance Android apps using Kotlin and modern development practices.",
    color: "bg-green-500 hover:bg-green-600",
  },
];
export default function Services() {
  return (
    <section className="bg-[#0b1220] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <div className="grid md:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#111827] rounded-xl p-6 text-center shadow-lg hover:scale-105 transition-transform"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500"></div>

              <h3 className="text-2xl font-semibold mb-3">
                {service.title}
              </h3>

              <p className="text-gray-400 text-sm mb-5">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}