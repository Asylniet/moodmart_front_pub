'use client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import React, { ReactNode, useState } from 'react'
import { NextUIProvider } from '@nextui-org/react'
import { AppProgressBar as ProgressBar } from 'next-nprogress-bar'

export default function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <QueryClientProvider client={queryClient}>
      <NextUIProvider>{children}</NextUIProvider>
      {/*<ReactQueryDevtools buttonPosition="top-left" initialIsOpen={false} />*/}
      <ProgressBar
        height="2px"
        color="#AB8677"
        options={{ showSpinner: false }}
      />
    </QueryClientProvider>
  )
}
