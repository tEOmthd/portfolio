import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fortawesome/fontawesome-free/css/all.min.css'
import '@fontsource/funnel-display/latin-600.css'
import '@fontsource/funnel-sans/latin-400.css'
import '@fontsource/funnel-sans/latin-500.css'
import '@fontsource/funnel-sans/latin-600.css'
import '@fontsource/syne/latin-800.css'

import App from './components/App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)