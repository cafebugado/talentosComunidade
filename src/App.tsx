import { Toaster } from 'sonner'
import { Home } from './pages/Home'

export default function App() {
  return (
    <>
      <Home />
      <Toaster
        position="top-right"
        richColors
        closeButton
        toastOptions={{
          style: {
            fontFamily: 'var(--font-sans)',
            borderRadius: '12px',
          },
        }}
      />
    </>
  )
}
