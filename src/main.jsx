import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import { Toaster } from './components/ui/toast'
import { Toaster } from 'sonner'
import { Provider } from 'react-redux'
import store from './redux/store'
import { RouterProvider } from 'react-router-dom'
import router from './routes/router'

createRoot(document.getElementById('root')).render(
    <Provider store={store}>
        <Toaster />
    <RouterProvider router={router} />
    </Provider>
)
