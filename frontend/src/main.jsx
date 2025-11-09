import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Pagina from './components/Pagina.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Pagina />
    {/* <App /> */}
    {/* <Saludo /> */}
  </StrictMode>
)
