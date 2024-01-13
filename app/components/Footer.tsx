import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Year from './Year'

const Footer = () => {
  return (
    <footer className='navbar bg-neutral bottom-0 sticky min-h-0'>
        <div className='navbar-start text-xs text-neutral-500'>&copy; <Year /> l&ouml;f baking company</div>
        <div className='navbar-end'>
            <SocialMediaIconLink
                name='facebook'
                url='https://www.facebook.com/LofandPuddingJ'
                imageSrc='/Facebook_Logo_Secondary.png'
            />
            <SocialMediaIconLink
                name='instagram'
                url='https://www.instagram.com/lofandpuddingj'
                imageSrc='/Instagram_Glyph_White.png'
            />
        </div>
    </footer>
  )
}

interface SocialMediaDescription {
    name: string,
    url: string,
    imageSrc: string
}

const SocialMediaIconLink = (social: SocialMediaDescription) => {
    return (
        <span className='px-2'>
            <Link target='_blank' href={social.url}>
                <Image
                    width={20}
                    height={20}
                    alt={social.name}
                    src={social.imageSrc}
                />
            </Link>
        </span>
    );
}

export default Footer