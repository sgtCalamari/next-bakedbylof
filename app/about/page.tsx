import Image from 'next/image'
import React from 'react'
import jeremyAndJoe from '/public/photos/untitled-3428.jpg'
import featureImage from '/public/photos/pexels-geraud-pfeiffer-6605304.jpg'

export default function AboutPage() {
    return (
        <div className='flex p-5'>
            <div className='lg:grid lg:grid-cols-8 lg:gap-1'>
                <div className='hidden w-full card rounded-box place-items-center lg:flex lg:col-span-3'>
                    <Image alt='Jeremy and Joe' src={jeremyAndJoe} className='rounded-md' />
                </div>
                <div className='py-2 px-4 mb-2 card bg-base-300 rounded-box lg:col-start-4 lg:col-span-5'>
                    <h1 className='mb-4 text-3xl font-bold text-center'>Meet Your Local Sourdough Bakers.</h1>
                    <div className='text-justify'>
                        <p className='mb-2'>Starting from meager beginnings, L&ouml;f is the pride and joy of Jeremy and Joe Martin. Based in East Longmeadow, MA, Joe and Jeremy have been baking bread for their community since 2022.</p>
                        <p className='mb-2'>Simple ingredients can come together to become more than the sum of their parts. L&ouml;f celebrates this by striving to keep our products free from additives or preservatives. Our plain sourdough bread is made from flour, water and salt&mdash;the rest is just time and love.</p>
                        <p className='mb-2'>We&apos;ve grown to include more than the humble plain l&ouml;f we started with, but we&apos;ve stuck to our roots and mission to bring simple ingredients together with love. All of our products are naturally leavened with sourdough starter instead of commercial yeast.</p>
                        <div className='divider divider-vertical' />
                        <p className='mb-2'>Between bread, bagels and cookies, we hope to become your go-to sourdough source!</p>
                    </div>
                </div>
                <div className='lg:hidden w-full card rounded-box place-items-center lg:flex lg:col-span-3'>
                    <Image alt='Jeremy and Joe' src={jeremyAndJoe} className='rounded-md' />
                </div>
            </div>
        </div>
    )
}