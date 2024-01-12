import Link from 'next/link'
import React from 'react'

const OrderPage = () => {
    return (
        <div className='hero min-h-screen' style={{ backgroundImage: 'url(/photos/pexels-life-of-pix-9095.jpg)' }}>
            <div className='hero-overlay bg-opacity-60'></div>
            <div className='hero-content text-center text-neutral-content'>
                <div className='max-w-md'>
                    <h1 className='mb-5 text-5xl font-bold'>Coming Soon!</h1>
                    <p className='mb-5'>L&ouml;f&apos;s Order page is currently under construction. In the meantime, please reach out via <Link className='link link-primary' href='https://www.facebook.com/LofandPuddingJ'>Facebook</Link> or <Link className='link link-primary' href='https://www.instagram.com/lofandpuddingj'>Instagram</Link> for order inquiries.</p>
                </div>
            </div>
        </div>
    )
}

export default OrderPage