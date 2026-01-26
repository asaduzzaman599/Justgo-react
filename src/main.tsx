import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './utils/queryClient.ts'
import { CurrencyProvider } from './providers/CurrencyContextProvider.tsx'
import GlobalFilterProvider from './components/products/GlobalFilterProvider.tsx'
import ErrorBoundary from './providers/ErrorBoundaryProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary >
      <QueryClientProvider client={queryClient}>
        <CurrencyProvider>
          <BrowserRouter>
            <GlobalFilterProvider>
              <App />
            </GlobalFilterProvider>
          </BrowserRouter>
        </CurrencyProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  </StrictMode>,
)
