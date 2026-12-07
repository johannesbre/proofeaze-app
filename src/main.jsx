import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/stil.css'
import App from './App.jsx'
import SakProvider from './state/SakProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SakProvider>
      <App />
    </SakProvider>
  </StrictMode>,
)
