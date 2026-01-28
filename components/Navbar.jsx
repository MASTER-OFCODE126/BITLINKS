'use client'
import Link from 'next/link'
import React, { useState } from 'react'

const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <nav className="text-white w-full bg-purple-700 px-4 md:px-11">
      <div className="h-12 flex justify-between items-center">
        {/* Logo */}
        <div className="font-bold text-fuchsia-100 text-lg">
          BitLinks
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-4 items-center text-sm">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/contact">Contact Us</Link></li>
          <li>
            <Link href="/shorten">
              <button className="bg-white text-purple-700 px-3 py-1 rounded-lg">
                Try Now
              </button>
            </Link>
          </li>
          <li>
            <Link target='_blank' href="https://github.com/MASTER-OFCODE126">
              <button className="bg-white text-purple-700 px-3 py-1 rounded-lg">
                Github
              </button>
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden flex flex-col gap-3 pb-4 text-sm">
          <li><Link href="/" onClick={() => setOpen(false)}>Home</Link></li>
          <li><Link href="/about" onClick={() => setOpen(false)}>About</Link></li>
          <li><Link href="/contact" onClick={() => setOpen(false)}>Contact Us</Link></li>
          <li>
            <Link href="/shorten" onClick={() => setOpen(false)}>
              <button className="bg-white text-purple-700 px-3 py-1 rounded-lg w-fit">
                Try Now
              </button>
            </Link>
          </li>
          <li>
            <Link href="/" onClick={() => setOpen(false)}>
              <button className="bg-white text-purple-700 px-3 py-1 rounded-lg w-fit">
                Github
              </button>
            </Link>
          </li>
        </ul>
      )}
    </nav>
  )
}

export default Navbar
