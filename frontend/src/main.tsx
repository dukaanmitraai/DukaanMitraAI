import React, { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import { BusinessProvider } from './store'
import './styles.css'

function ReadyApp() {
  useEffect(() => {
    // The launch screen starts before React downloads and exits only once the app mounts.
    window.dispatchEvent(new Event('dukaanmitra:ready'))
  }, [])
  return <App/>
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><HashRouter><BusinessProvider><ReadyApp/></BusinessProvider></HashRouter></React.StrictMode>)
if(import.meta.env.PROD && 'serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register(new URL('./sw.js',document.baseURI)).catch(console.error))
