import React, { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import axios from 'axios'
import App from './App.jsx'
import { ErrorToast } from '../components/ErrorToast'
import './index.css'
import './theme.css'

// All API calls use relative paths; point VITE_API_URL at the deployed server in production.
axios.defaults.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000'
// the login token is an httpOnly cookie set by the server; this sends it, and scripts never see it
axios.defaults.withCredentials = true
axios.interceptors.response.use(undefined, (error) => {
    if (error.response?.status === 429) ErrorToast('Too many attempts. Wait a few minutes and try again.', 3000)
    return Promise.reject(error)
})

ReactDOM.createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>)
