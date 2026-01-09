import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from '../src/App.jsx'
import Layout from '../src/Layout.jsx'
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Layout>
    <App />
  </Layout>
  </BrowserRouter>
)
