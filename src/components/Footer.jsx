"use client";
import Link from "next/link";
import toast from "react-hot-toast";
import { FaFacebook, FaInstagram, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="mt-10 bg-green-950 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 p-6 md:grid-cols-4">
        <div><b className="text-xl">CaterPro</b><p>Good food for every gathering.</p></div>
        <nav className="flex flex-col gap-1">
          <Link href="/">Home</Link><Link href="/packages">Catering Services</Link><Link href="/about">About Us</Link><Link href="/contact">Contact</Link>
        </nav>
        <div>
          <p>Dhaka, Bangladesh</p>
          <div className="mt-2 flex gap-3 text-xl">
            <a href="https://facebook.com" aria-label="Facebook"><FaFacebook /></a>
            <a href="https://instagram.com" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://x.com" aria-label="X"><FaXTwitter /></a>
          </div>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); toast("Newsletter is coming soon"); }} className="flex flex-col gap-2">
          <p>Newsletter</p>
          <input className="input text-stone-900" type="email" placeholder="Your email" required />
          <button className="btn !bg-amber-700">Subscribe</button>
        </form>
      </div>
      <p className="border-t border-green-800 p-4 text-center text-sm">&copy; 2026 CaterPro. All rights reserved.</p>
    </footer>
  );
}
