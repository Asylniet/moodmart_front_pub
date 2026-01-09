import type { Metadata } from 'next'
import '../globals.css'
import Footer from '@/components/widgets/Footer'
import Providers from '@/providers/Providers'
import Head from 'next/head'
import { AuthProvider } from '@/providers/AuthProvider'
import HeaderWrapper from '@/components/widgets/HeaderWrapper'
import { ScrollUpButton } from '@/components/widgets/ScrollUpButton'
import { WhatsAppButton } from '@/components/widgets/WhatsAppButton'
import { categoriesAPI } from '@/services/categories'
import Header from '@/components/widgets/Header'
import { CategoryProvider } from '@/providers/CategoryProvider'
import BottomNavigation from '@/components/widgets/BottomNavigation'
import { FillUserdataModal } from '@/components/widgets/FillUserdataModal'

export const metadata: Metadata = {
  title: 'MoodMart',
  description: 'Косметика для всех',
  icons: {
    icon: 'favicon.ico',
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const categories = await categoriesAPI.getAllCategories()
  return (
    <html lang="en">
      <Head>
        <meta name="viewport" content="viewport-fit=cover" />
      </Head>
      <body>
        <Providers>
          <div id="wrapper" className="flex flex-col min-h-screen">
            <Header categories={categories} />
            <main className="w-full max-w-screen-4xl mx-auto">
              <CategoryProvider categories={categories}>
                <AuthProvider>{children}</AuthProvider>
                <FillUserdataModal />
              </CategoryProvider>
            </main>
            <BottomNavigation />
            <Footer />
            <div className="flex flex-col items-center justify-center gap-1 fixed right-2 bottom-16 md:bottom-2">
              <ScrollUpButton />
              <WhatsAppButton />
            </div>
          </div>
        </Providers>
      </body>
    </html>
  )
}
