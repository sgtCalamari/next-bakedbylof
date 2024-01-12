'use client';
import React from 'react'
import Logo from './Logo'
import Link from 'next/link'

const Navbar = () => {
    return (
        <div className='navbar bg-neutral'>
            <div className='navbar-start'>
                <Logo />
                <div className='dropdown'>
                    <div tabIndex={0} role='button' className='btn btn-ghost m-1 lg:hidden'>
                        <svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
                    </div>
                    <ul tabIndex={0} className="dropdown-content menu menu-sm mt-3 z-[1] p-2 shadow bg-base-100 rounded-box">
                        <li><Link href='/about'>About Us</Link></li>
                        <li>
                            <Link href='/products'>Our Products</Link>
                            <ul className="p-2">
                                <li><Link href='/products#bagels'>Bagels</Link></li>
                                <li><Link href='/products#bread'>Bread</Link></li>
                                <li><Link href='/products#cookies'>Cookies</Link></li>
                            </ul>
                        </li>
                    </ul>
                </div>
            </div>
            <div className='navbar-center hidden lg:flex'>
                <ul className='menu menu-horizontal px-1'>
                    <li><Link href='/about/'>About Us</Link></li>
                    <li>
                        <details>
                            <summary>Our Products</summary>
                            <ul className='menu dropdown-content p-2 z-[1] shadow bg-base-100 rounded-box'>
                                <li><Link href='/products#bagels'>Bagels</Link></li>
                                <li><Link href='/products#bread'>Bread</Link></li>
                                <li><Link href='/products#cookies'>Cookies</Link></li>
                            </ul>
                        </details>
                    </li>
                </ul>
            </div>
            <div className='navbar-end'>
                <Link href='/order' className='btn btn-primary'>Order</Link>
            </div>
        </div>
    )
}

export default Navbar