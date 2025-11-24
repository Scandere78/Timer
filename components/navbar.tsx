"use client"

import React from 'react'
import Link from 'next/link'

const LinkNav = ({ children, url }: { children: React.ReactNode, url: string }) => {
  return (
    <Link href={url} className='hover:text-amber-200 transition'>
      {children}
    </Link>
  )
}

export default function Navbar() {
  return (
    <div className="absolute top-0 left-0 h-screen w-12 sm:w-16 md:w-20 flex flex-col items-center justify-center bg-black border-r border-white/75 z-50">


      <nav className='flex flex-col items-center space-y-12 sm:space-y-16 md:space-y-20 text-white font-semibold text-[8px] sm:text-[9px] md:text-[10px] font-orbitron'>
        <div className='rotate-90 whitespace-nowrap'>
          <LinkNav url="https://instagram.com">INSTAGRAM</LinkNav>
        </div>
        <div className='rotate-90 whitespace-nowrap'>
          <LinkNav url="https://facebook.com">FACEBOOK</LinkNav>
        </div>
        <div className='rotate-90 whitespace-nowrap'>
          <LinkNav url="https://twitter.com">TWITTER</LinkNav>
        </div>
      </nav>

    </div>
  )
}
