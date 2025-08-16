import React from 'react'
import Link from 'next/link'
import Navitems from './Navitems'
import { SignedIn,SignInButton,SignUpButton,SignedOut,UserButton } from '@clerk/nextjs'

const Navbar = () => {
  return (
    <nav className="navbar">
        <Link href="/">
            <div className="flex items-center gap-2.5">
                <img src="/images/logo.svg" alt="logo" width={46} height={44}/>
            </div>
        </Link>
        <div className='flex items-center gap-8'>
            <Navitems/>
            <SignedOut>
                <SignInButton >
                  <button className='btn-signin'>Sign-In</button>
                </SignInButton>
            </SignedOut>
            <SignInButton>
              <UserButton />
            </SignInButton>


        </div>
    </nav>
  )
}

export default Navbar