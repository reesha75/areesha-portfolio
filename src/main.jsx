import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* BrowserRouter yahan se hata diya kyunki App.jsx mein pehle se hai */}
    <App />
  </React.StrictMode>,
)