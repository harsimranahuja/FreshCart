import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Context1Provider from './components/Context/Context1.jsx'



createRoot(document.getElementById('root')).render(
  // <StrictMode>
  <Context1Provider>
    <App />
  </Context1Provider>

  // </StrictMode>,
)
