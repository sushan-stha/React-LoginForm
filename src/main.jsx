import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import FormVlidation from './FormWithValidation/FormValidation.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FormVlidation />
    {/* <App /> */}
  </StrictMode>,
)
