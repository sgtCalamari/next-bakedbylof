import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Year from './Year'

const Footer = () => {
  return (
    <footer className='navbar bg-neutral bottom-0 sticky min-h-0'>
        <div className='navbar-start text-xs text-neutral-500'>&copy; <Year /> l&ouml;f baking company</div>
        <div className='navbar-center' />
        <div className='navbar-end'>
            <span className='px-2'>
                <Link target='_blank' href='https://www.facebook.com/LofandPuddingJ'>
                    <Image
                        width={20}
                        height={20}
                        alt='facebook'
                        src='/Facebook_Logo_Secondary.png'
                    />
                </Link>
            </span>
            <span className='px-2'>
                <Link target='_blank' href='https://www.instagram.com/lofandpuddingj'>
                    <Image
                        width={20}
                        height={20}
                        alt='instagram'
                        src='/Instagram_Glyph_White.png'
                    />
                </Link>
            </span>
        </div>
    </footer>
  )
}

export default Footer