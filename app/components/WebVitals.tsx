'use client';
import React from 'react'
import Script from 'next/script'

const WebVitals = () => {
    return (
        <>
            <script src="https://rybbit.joemart.in/api/script.js" data-site-id="1" defer></script>
            <script defer src="http://umami.joemart.in/script.js" data-website-id="e33c535f-4f4c-42fb-b51c-059f563e5331"></script>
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
