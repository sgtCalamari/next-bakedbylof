import React from 'react'
import Logo from './Logo'
import Link from 'next/link'

interface NavbarProps {
    children: React.ReactNode;
}

const Navbar = ({ children }: NavbarProps) => {
    return (
        <ResponsiveNavDrawer navId="nav-drawer">
            { children }
        </ResponsiveNavDrawer>
    )
}

const NavbarContents = () => {
    return (
        <>
            <li><Link href='/about'>About Us</Link></li>
            <li>
                <details>
                    <summary><Link href='/products'>Our Products</Link></summary>
                    <ul className='p-2'>
                        <ProductsMenuContents />
                    </ul>
                </details>
            </li>
        </>
    )
}

const ProductsMenuContents = () => {
    return (
        <>
            <li><Link href='/products#bagels'>Bagels</Link></li>
            <li><Link href='/products#bread'>Bread</Link></li>
            <li><Link href='/products#cookies'>Cookies</Link></li>
        </>
    )
}

interface ResponsiveNavDrawerProps {
    navId: string;
    children: React.ReactNode;
}

const ResponsiveNavDrawer = ({ navId, children }: ResponsiveNavDrawerProps) => {
    return (
        <div className="drawer">
            <input id={navId} type="checkbox" className="drawer-toggle" />
            <div className="drawer-content flex flex-col">
                <div className="w-full navbar bg-neutral">
                    <div className="navbar-start">
                        <div className='hidden lg:block'><Logo /></div>
                        <div className='lg:hidden'>
                            <label htmlFor={navId} aria-label="open sidebar" className="btn btn-square btn-ghost">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-6 h-6 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                            </label>
                        </div>
                    </div>
                    <div className="navbar-center">
                        <div className="lg:hidden"><Logo /></div>
                        <div className="flex-none hidden lg:block">
                            <ul tabIndex={0} className="menu menu-sm menu-horizontal mt-3 z-[1] p-2 shadow rounded-box">
                                <NavbarContents />
                            </ul>
                        </div>
                    </div>
                    <div className='navbar-end'>
                        <Link href='/order' className='btn btn-primary'>Order</Link>
                    </div>
                </div>
                {children}
            </div>
            <div className="drawer-side">
                <label htmlFor={navId} aria-label="close sidebar" className="drawer-overlay"></label>
                <ul className="menu p-4 w-64 min-h-full bg-base-200">
                    <NavbarContents />
                    <div className='divider divider-vertical' />
                    <li><Link href='/order' className='btn btn-primary btn-sm'>Order</Link></li>
                </ul>
            </div>
        </div>
    )
}

export default Navbar