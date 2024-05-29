import React from 'react'
import Logo from './Logo'
import Link from 'next/link'
import NavDrawerItem from './NavDrawerItem'
import NavDrawerListItem from './NavDrawerListItem'
import ProductMenuToggle from './ProductMenuToggle'
import MenuDownload from './MenuDownload'

interface NavbarProps {
    children: React.ReactNode;
}

const Navbar = ({ children }: NavbarProps) => {
    return (
        <ResponsiveNavDrawer navId="nav-drawer">
            {children}
        </ResponsiveNavDrawer>
    )
}

interface NavbarContentsProps {
    isDrawerContents?: boolean;
}

const NavbarContents = ({ isDrawerContents }: NavbarContentsProps) => {
    if (isDrawerContents) {
        return (<>
            <NavDrawerListItem><Link href='/about'>About Us</Link></NavDrawerListItem>
            <li>
                <details>
                    <summary><NavDrawerItem><Link href='/products'>Our Products</Link></NavDrawerItem></summary>
                    <ul className='p-2'>
                        <ProductsMenuContents isDrawerContents />
                    </ul>
                </details>
            </li>
            <NavDrawerListItem><MenuDownload></MenuDownload></NavDrawerListItem>
        </>);
    } else {
        return (<>
            <li><Link href='/about'>About Us</Link></li>
            <li>
                <details>
                    <summary id='products-menu'><Link href='/products'>Our Products</Link></summary>
                    <ul tabIndex={0} className='z-[1] p-2'>
                        <ProductsMenuContents />
                    </ul>
                </details>
            </li>
            <li><MenuDownload></MenuDownload></li>
        </>);
    }
}

interface ProductsMenuContentsProps {
    isDrawerContents?: boolean;
}

const ProductsMenuContents = ({ isDrawerContents }: ProductsMenuContentsProps) => {
    const innerHtml = [
        <Link href='/products#bagels' key='bagels'>Bagels</Link>,
        <Link href='/products#bread' key='bread'>Bread</Link>,
        <Link href='/products#cookies' key='cookies'>Cookies</Link>,
    ];
    return isDrawerContents ?
        <>{innerHtml.map(e => { return (<NavDrawerListItem key={e.key}>{e}</NavDrawerListItem>) })}</> :
        <>{innerHtml.map(e => { return (<li key={e.key}><ProductMenuToggle>{e}</ProductMenuToggle></li>) })}</>;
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
                <div className="w-full navbar bg-base-300">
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
                            <ul tabIndex={0} className="menu menu-sm menu-horizontal mt-3 z-[1] p-2">
                                <NavbarContents />
                            </ul>
                        </div>
                    </div>
                    <div className='navbar-end'>
                        <Link href='https://order.bakedbylof.com' className='btn btn-primary'>Order</Link>
                    </div>
                </div>
                {children}
            </div>
            <div className="drawer-side">
                <label htmlFor={navId} aria-label="close sidebar" className="drawer-overlay"></label>
                <ul className="menu p-4 w-64 min-h-full bg-base-200">
                    <NavbarContents isDrawerContents />
                    <div className='divider divider-vertical' />
                    <NavDrawerListItem><Link href='https://order.bakedbylof.com' className='btn btn-primary btn-sm'>Order</Link></NavDrawerListItem>
                </ul>
            </div>
        </div>
    )
}

export default Navbar