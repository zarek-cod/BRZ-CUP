import '@fontsource/barlow-condensed/latin-700.css'
import '@fontsource/barlow-condensed/latin-800-italic.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './app/App.tsx'
import './styles/main.css'

const root = document.getElementById('root')
if (!root) {
  throw new Error('No se encontró el nodo de la aplicación.')
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
