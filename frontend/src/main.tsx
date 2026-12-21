import React from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import { BusinessProvider } from './store'
import './styles.css'
createRoot(document.getElementById('root')!).render(<React.StrictMode><HashRouter><BusinessProvider><App/></BusinessProvider></HashRouter></React.StrictMode>)
if(import.meta.env.PROD && 'serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register(new URL('./sw.js',document.baseURI)).catch(console.error))
