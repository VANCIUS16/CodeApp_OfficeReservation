import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import PowerProvider from './PowerProvider.tsx'
import { ThemeProvider } from './context/ThemeContext.tsx'
import { QueryClient } from '@tanstack/react-query'
import { ThemedApp } from './components/ThemedApp.tsx'

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 5 * 60 * 1000, // 5 min
            refetchOnWindowFocus: false
        },
    },
});

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <PowerProvider>
            <ThemeProvider>
                <ThemedApp/>
            </ThemeProvider>
        </PowerProvider>
    </StrictMode>
)
