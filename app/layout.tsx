import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'HeirSats - Bitcoin Inheritance Templates',
  description: 'Generate secure Bitcoin inheritance scripts using Miniscript. Create P2WSH addresses for various inheritance scenarios.',
  keywords: ['bitcoin', 'inheritance', 'miniscript', 'p2wsh', 'cryptocurrency', 'estate planning'],
  authors: [{ name: 'HeirSats' }],
  openGraph: {
    title: 'HeirSats - Bitcoin Inheritance Templates',
    description: 'Generate secure Bitcoin inheritance scripts using Miniscript',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
