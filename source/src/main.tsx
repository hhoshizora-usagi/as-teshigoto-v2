import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App, { VARIANT } from './entry'
import { loadFonts } from './lib/fonts'

loadFonts(VARIANT)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
