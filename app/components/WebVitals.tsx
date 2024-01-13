'use client';
import React from 'react'
import Script from 'next/script'

const WebVitals = () => {
    return (
        <>
            <Script strategy='afterInteractive' src="https://www.googletagmanager.com/gtag/js?id=G-PWFE5YRK8H" />
            <script
                dangerouslySetInnerHTML={{
                __html: `
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', 'G-PWFE5YRK8H');
                `
            }} />
        </>
    )
}

export default WebVitals