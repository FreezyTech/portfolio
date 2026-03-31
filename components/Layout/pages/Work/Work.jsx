"use client";

import Image from "next/image";

const projects = [
  {
    title: "E-Commerce Website",
    desc: "A modern e-commerce platform built with Next.js and Tailwind CSS.",
    image: "/mywork/bnb.png",
    button: "bg-blue-500 hover:bg-blue-600",
  },
  {
    title: "Android Task Manager",
    desc: "A productivity app to manage daily tasks using Java and Android Studio.",
    image: "/mywork/mobile.jpeg",
    button: "bg-green-500 hover:bg-green-600",
  },
];

export default function Work() {
  return (
    <section className="bg-[#0b1220] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">My Work</h2>
        <p className="text-gray-400 mb-8">Featured Projects</p>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-[#111827] rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform"
            >
              <div className="relative w-full h-[220px]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-5">
                <h3 className="text-2xl font-semibold mb-2">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm mb-4">
                  {project.desc}
                </p>

                <button
                  className={`${project.button} px-5 py-2 rounded-md text-sm transition`}
                >
                  View Project
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}