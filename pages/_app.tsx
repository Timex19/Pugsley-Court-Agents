"use client"
import '../src/index.css'
// Leaflet CSS for map previews (loaded globally)
import 'leaflet/dist/leaflet.css'
import type { AppProps } from 'next/app'
import Head from 'next/head'
import { Header } from '../src/components/Header'
import { Footer } from '../src/components/Footer'

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        {/* Place favicon in public/ and reference it here */}
        <link rel="icon" type="image/svg+xml" href="/pasted-image.svg" />
        <link rel="shortcut icon" href="/pasted-image.svg" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Pugsley Court Agents</title>
      </Head>
      <div className="min-h-screen bg-navy text-ivory font-sans selection:bg-gold selection:text-navy flex flex-col">
        <Header />
        <main className="flex-grow">
          <Component {...pageProps} />
        </main>
        <Footer />
      </div>
    </>
  )
}
