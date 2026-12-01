import { useEffect } from 'react';
import { useCookies } from 'react-cookie';
import { useLocation, useNavigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext.jsx'
import ExtraCompo from './ExtraCompo.jsx';

export default function HomePage() {
    const navigate = useNavigate()
    const { pathname } = useLocation()
    const [cookies] = useCookies()
    useEffect(() => {
        if (!cookies.session) navigate('/login')
        // only the bare root redirects; deep links and reloads stay on their page
        else if (pathname === '/') navigate('/home')
    }, [])
    return (
        <CartProvider>
            <ExtraCompo />
        </CartProvider>
    )
}
