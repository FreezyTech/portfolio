"use client";

export default function About() {
  return (
    <section className="bg-[#0b1220] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">About Me</h2>
        <div className="w-full h-[1px] bg-white/10 mb-6"></div>

        <p className="text-gray-400 max-w-3xl mb-10">
          I create beautiful and functional websites. Passionate about design,
          development, and building clean user experiences.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[#111827] rounded-xl p-8 text-center shadow-lg">
            <h3 className="text-4xl font-bold mb-2">2+</h3>
            <p className="text-gray-400">Years Experience</p>
          </div>

          <div className="bg-[#111827] rounded-xl p-8 text-center shadow-lg">
            <h3 className="text-4xl font-bold mb-2">20+</h3>
            <p className="text-gray-400">Projects Completed</p>
          </div>

          <div className="bg-[#111827] rounded-xl p-8 text-center shadow-lg">
            <h3 className="text-4xl font-bold mb-2">8+</h3>
            <p className="text-gray-400">Happy Clients</p>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
        
        </div>
      </div>
    </section>
  );
}