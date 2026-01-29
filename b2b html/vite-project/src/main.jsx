import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

// Import CSS files
import './css/tokens.css'
import './css/base.css'
import './css/components.css'
import './css/themes.css'

import { ContextProvider } from './contexts/ContextProvider'

function Root() {
  return (
    <StrictMode>
      <ContextProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ContextProvider>
    </StrictMode>
  )
}

createRoot(document.getElementById('root')).render(<Root />)
