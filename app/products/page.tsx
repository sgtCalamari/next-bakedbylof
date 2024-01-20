import Image, { StaticImageData } from 'next/image'
import React, { ReactPropTypes } from 'react'
import bagels from '/public/photos/pexels-g-14589732.jpg'
import bread from '/public/photos/pexels-lisa-fotios-1550021.jpg'
import cookies from '/public/photos/pexels-lisa-fotios-230325.jpg'

const ProductsPage = () => {
    return (
        <>
            <div className='flex p-2 mt-2 mx-2 rounded-box bg-base-300 place-content-center'><h1 className='m-5 text-center text-5xl font-bold'>Our Products</h1></div>
            <div className='flex p-2 join join-vertical'>
                <ProductCard 
                    id='bagels' 
                    image={bagels}
                    imageAlt='bagels'
                    title='Sourdough Bagels' 
                    description='L&ouml;f&apos;s newest addition to the sourdough family! Made in the traditional &quot;boil then bake&quot; fashion, our bagels are a delicious addition to any breakfast spread. Available in the following varieties: plain, cinnamon sugar, asiago, salt, onion and everything.'
                />
                <ProductCard 
                    id='bread' 
                    image={bread} 
                    imageAlt='bread'
                    title='Sourdough Bread' 
                    description='Sourdough bread is l&ouml;f&apos;s longest-standing and namesake product. Naturally leavened using sourdough starter instead of commercial yeast, each loaf is made by hand and takes two whole days to go from start to finish! Our plain l&ouml;f is most popular, but make sure to check out our many varities&ndash;Garlic Parmesan, Cheddar Jalapeno, Cinnamon and Apples & Cinnamon&ndash;and seasonal offerings, too!' 
                />
                <ProductCard 
                    id='cookies' 
                    image={cookies} 
                    imageAlt='cookies'
                    title='Sourdough Cookies' 
                    description='Looking for something to satisfy that sweet craving? We&apos;ve got a cookie for you. Our brown butter chocolate chip cookies are made with sourdough starter to make them healthier than your average chocolate chip cookie! As with all of our products, we bring together simple, natural ingredients and let them shine&mdash;our cookies are no exception!' 
                />
            </div>
        </>
    )
}

interface Product {
    id: string,
    image: StaticImageData,
    imageAlt: string,
    title: string,
    description: string,
}

const ProductCard = (product: Product) => {
    return (
        <div id={product.id} className='card lg:card-side mb-2 bg-base-300 shadow-xl rounded-box place-items-center join-item'>
            <div className='lg:grid lg:grid-cols-6 lg:gap-0'>
                <div className='lg:col-span-2'><figure><Image src={product.image} alt={product.imageAlt} /></figure></div>
                <div className='lg:col-span-4'><div className="card-body">
                    <h2 className="card-title">{product.title}</h2>
                    <p>{product.description}</p>
                </div>
                </div>
            </div>
        </div>
    );
}

export default ProductsPage