import Head from 'next/head'
import Providers from '@/providers/Providers'
import '../globals.css'
import HeaderWrapper from '@/components/widgets/HeaderWrapper'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <Head>
        <meta name="viewport" content="viewport-fit=cover" />
      </Head>
      <body>
        <Providers>
          <HeaderWrapper />
          <main className="w-full max-w-screen-4xl mx-auto">{children}</main>
        </Providers>
      </body>
    </html>
  )
}
