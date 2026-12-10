import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import FloatingWhatsApp from './components/layout/FloatingWhatsApp.tsx'

const preloadReloadKey = 'vite-preload-reload'
const preloadReloadTime = Number(sessionStorage.getItem(preloadReloadKey))
if (preloadReloadTime && Date.now() - preloadReloadTime > 30_000) {
  sessionStorage.removeItem(preloadReloadKey)
}

window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault()

  const lastReload = Number(sessionStorage.getItem(preloadReloadKey))
  if (!lastReload || Date.now() - lastReload > 30_000) {
    sessionStorage.setItem(preloadReloadKey, String(Date.now()))
    window.location.reload()
  }
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <>
      <App />
      <FloatingWhatsApp />
    </>
  </StrictMode>,
)
