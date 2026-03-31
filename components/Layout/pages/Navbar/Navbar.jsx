"use client";
import Link from "next/link";
export default function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center px-8 py-4 absolute top-0 left-0 z-50">
      
      {/* Logo */}
      <h1 className="text-white text-xl font-bold">
        <span className="text-white">P</span>ortfolio
      </h1>

      {/* Menu */}
      {/* <ul className="hidden md:flex gap-8 text-gray-300 text-sm">
        <li><Link href="#">Home</Link></li>
        <li><Link href="#">About</Link></li>
        <li><Link href="#">Portfolio</Link></li>
        <li><Link href="#">Service</Link></li>
        <li><Link href="#">Blog</Link></li>
        <li><Link href="#">Contact</Link></li>
      </ul> */}
      {/* Hire Me Button */}
     <a href="shreyasubedi48@gmail.com">
  <button className="bg-red-500 text-white px-4 py-2 rounded-md text-sm hover:bg-red-600 transition">
    Hire Me
  </button>
</a>
    </nav>
  );
}