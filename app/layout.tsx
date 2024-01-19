import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WebVitals from './components/WebVitals'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Löf',
  description: 'Sourdough Bagels, Breads, Cookies and more Baked by Löf',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-theme="coffee">
      <body className={inter.className}>
        <WebVitals />
        <Navbar>
          <div className='min-h-screen'>{children}</div>
        </Navbar>
        <Footer />
      </body>
    </html>
  )
}
