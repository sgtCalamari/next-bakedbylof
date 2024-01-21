import Link from 'next/link'

const NotFound = () => {
    return (
        <div className='hero min-h-screen' style={{ backgroundImage: 'url(/photos/pexels-geraud-pfeiffer-6605304.jpg)' }}>
            <div className='hero-overlay bg-opacity-60'></div>
            <div className='hero-content text-center text-neutral-content'>
                <div className='block p-8 bg-neutral-600 bg-opacity-55 rounded-lg'>
                    <h1 className='mb-5 text-5xl font-bold'>Page Not Found</h1>
                    <p className='mb-5 text-lg'>It seems that l&ouml;f is in another oven...</p>
                    <Link className='btn btn-accent' href='/'>Go Home</Link>
                </div>
            </div>
        </div>
    )
}

export default NotFound