'use client';

import Link from 'next/link';

export default function GlobalError({ error, reset }: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    return (
        <html lang="en" data-theme="coffee">
            <body>
                <div className='hero min-h-screen' style={{ backgroundImage: 'url(/photos/pexels-geraud-pfeiffer-6605304.jpg)' }}>
                    <div className='hero-overlay bg-opacity-60'></div>
                    <div className='hero-content text-center text-neutral-content'>
                        <div className='block p-8 bg-neutral-600 bg-opacity-55 rounded-lg'>
                            <h1 className='mb-5 text-5xl font-bold'>Something Went Wrong</h1>
                            <p className='mb-5 text-lg'>Great googly&dash;moogly! That&apos;s a sour&dash;don&apos;t.</p>
                            <Link className='btn btn-accent' href='/'>Go Home</Link>
                        </div>
                    </div>
                </div>
            </body>
        </html>
    )
}