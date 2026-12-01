import React, { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import axios from 'axios'
import App from './App.jsx'
import './index.css'
import './theme.css'

// All API calls use relative paths; point VITE_API_URL at the deployed server in production.
axios.defaults.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000'
// sends the login token cookie so the server knows who is calling
axios.defaults.withCredentials = true
// the cookie only reaches the server on the same site, so also send the token as a header
axios.interceptors.request.use((config) => {
    const token = document.cookie.split('; ').find(c => c.startsWith('token='))?.slice(6)
    if (token) config.headers.Authorization = `Bearer ${decodeURIComponent(token)}`
    return config
})

ReactDOM.createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>)
