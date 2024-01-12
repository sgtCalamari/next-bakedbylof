import Image from 'next/image'
import React from 'react'
import bagels from '/public/photos/pexels-g-14589732.jpg'
import bread from '/public/photos/pexels-lisa-fotios-1550021.jpg'
import cookies from '/public/photos/pexels-lisa-fotios-230325.jpg'

const ProductsPage = () => {
    return (
        <>
            <h1 className='m-5 text-center text-5xl'>Our Products</h1>
            <div className='flex p-2 join join-vertical'>
                <div id='bagels' className='card lg:card-side mb-2 bg-base-300 shadow-xl bg-base-300 rounded-box place-items-center join-item'>
                    <div className='lg:grid lg:grid-cols-6 lg:gap-0'>
                        <div className='lg:col-span-2'><figure><Image src={bagels} alt='bagels' /></figure></div>
                        <div className='lg:col-span-4'>
                            <div className="card-body">
                                <h2 className="card-title">Sourdough Bagels</h2>
                                <p>L&ouml;f&apos;s newest addition to the sourdough family! Made in the traditional &quot;boil then bake&quot; fashion, our bagels are a delicious addition to any breakfast spread. Available in the following varieties: <b>plain, cinnamon sugar, asiago, salt, onion and everything.</b></p>
                            </div>
                        </div>
                    </div>
                </div>
                <div id='bread' className='card lg:card-side mb-2 bg-base-300 shadow-xl bg-base-300 rounded-box place-items-center join-item'>
                    <div className='lg:grid lg:grid-cols-6 lg:gap-0'>
                        <div className='lg:col-span-2'><figure><Image src={bread} alt='bagels' /></figure></div>
                        <div className='lg:col-span-4'>
                            <div className="card-body">
                                <h2 className="card-title">Sourdough Bread</h2>
                                <p>Sourdough bread is l&ouml;f&quot;s longest-standing and namesake product. Naturally leavened using sourdough starter instead of commercial yeast, each loaf is made by hand and takes two whole days to go from start to finish! Our plain l&ouml;f is most popular, but make sure to check out our many varities&ndash;<b>Garlic Parmesan, Cheddar Jalapeno, Cinnamon and Apples & Cinnamon</b>&ndash;and seasonal offerings, too!</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div id='cookies' className='card lg:card-side mb-2 bg-base-300 shadow-xl bg-base-300 rounded-box place-items-center join-item'>
                    <div className='lg:grid lg:grid-cols-6 lg:gap-0'>
                        <div className='lg:col-span-2'><figure><Image src={cookies} alt='bagels' /></figure></div>
                        <div className='lg:col-span-4'><div className="card-body">
                            <h2 className="card-title">Sourdough Cookies</h2>
                            <p>Looking for something to satisfy that sweet craving? We&apos;ve got a cookie for you. Our brown butter chocolate chip cookies are made with sourdough starter to make them healthier than your average chocolate chip cookie! As with all of our products, we bring together simple, natural ingredients and let them shine&mdash;our cookies are no exception!</p>
                        </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProductsPage