import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import { router } from './routes/Routes'
import Context from './context/Context'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Context>
    <RouterProvider router={router}></RouterProvider>
    </Context>
  </StrictMode>,
)
