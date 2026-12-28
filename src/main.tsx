import { createRoot } from 'react-dom/client'
import './index.css'
import { createRouter, RouterProvider } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen.ts'
import { StrictMode } from 'react'
import ThemeProvider from './lib/providers/ThemeProviders.tsx'
import { Toaster } from 'sonner'
import "@/lib/i18n/i18n.ts";
import I18nProvider from './lib/providers/I18nProvider.tsx'

const router = createRouter({
  routeTree: routeTree,
  defaultPreload: 'intent',
  scrollRestoration: true,
})
// Register things for typesafety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <I18nProvider>
        <RouterProvider router={router} />
      </I18nProvider>
    </ThemeProvider>
    <Toaster
      toastOptions={{
        style: {
          background: "#000000",
          color: "#ffffff",
          border: "1px solid #333333",
        },
      }}
    />
  </StrictMode>
)
