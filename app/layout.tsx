import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Student Loan Tax Optimizer',
  description: 'Optimize student loan payments for maximum tax benefits. Calculate the best payment strategy across multiple loans to maximize deductions and minimize total interest.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="946675f1-f7d7-4dfd-8efc-f20d30fbb922"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
