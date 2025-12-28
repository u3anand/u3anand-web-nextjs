"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white/80 dark:bg-black/80 backdrop-blur-md z-50 border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="font-bold text-xl">
            Home
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <Link
              href="/#about"
              className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
            >
              About
            </Link>
            <Link
              href="/#experience"
              className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
            >
              Experience
            </Link>
            <Link
              href="/#projects"
              className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
            >
              Projects
            </Link>
            <Link
              href="/publications"
              className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
            >
              Publications
            </Link>
            <Link
              href="/deepdives"
              className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
            >
              Deep Dives
            </Link>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
            >
              Resume
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <Link
              href="/#about"
              className="block py-2 text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              href="/#experience"
              className="block py-2 text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              Experience
            </Link>
            <Link
              href="/#projects"
              className="block py-2 text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              Projects
            </Link>
            <Link
              href="/publications"
              className="block py-2 text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              Publications
            </Link>
            <Link
              href="/deepdives"
              className="block py-2 text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              Deep Dives
            </Link>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="block py-2 text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              Resume
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}

