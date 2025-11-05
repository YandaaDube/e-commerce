"use client";

import Image from "next/image";
import Link from "next/link";
import { FaOpencart } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  return (
    <div className="  ">
      <nav
        className="bg-black flex items-center h-16 px-4 md:px-8"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {/* Logo */}
        <div className="flex-shrink-0">
          <Link href="/">
            <Image
              src="/logo.png"
              alt="Logo"
              width={80}
              height={30}
              className="  hover:scale-105"
              priority
            />
          </Link>
        </div>

        {/* Navigation Links */}
        <ul className="hidden md:flex ml-10 space-x-6 text-white items-center">
          <li className="hover:text-pink-300 transition-colors">
            <Link href="/">Home</Link>
          </li>
          <li className="hover:text-pink-300 transition-colors">
            <Link href="/shop">Shop</Link>
          </li>
          <li className="hover:text-pink-300 transition-colors">
            <Link href="/about">About Us</Link>
          </li>
          <li className="hover:text-pink-300 transition-colors">
            <Link href="/blog">Blog</Link>
          </li>
          <li className="hover:text-pink-300 transition-colors">
            <Link href="/contact">Contact Us</Link>
          </li>
        </ul>

        {/* Icons */}
        <div className="flex items-center space-x-8 ml-auto">
          <div className="flex flex-col items-center">
            <button
              className="text-white hover:text-pink-300 transition-all duration-300 hover:scale-110"
              aria-label="Shopping Cart"
            >
              <FaOpencart className="w-8 h-8" />
            </button>
            <span className="text-white text-xs mt-1">Cart</span>
          </div>

          <div className="flex flex-col items-center">
            <button
              className="text-white hover:text-pink-300 transition-all duration-300 hover:scale-110"
              aria-label="User Account"
            >
              <FaUserCircle className="w-8 h-8" />
            </button>
            <span className="text-white text-xs mt-1">Sign In</span>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
