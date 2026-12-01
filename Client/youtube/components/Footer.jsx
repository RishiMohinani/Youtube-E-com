import { Link } from 'react-router-dom';
import { Logo } from './ui';

export default function Footer() {
    return (
        <footer className="oa-foot">
            <div className="oa-wrap">
                <div>
                    <Logo />
                    <p style={{ marginTop: 14, maxWidth: '52ch' }}>
                        A demo storefront for YouTube growth services: sign up, browse, save favourites,
                        pay with Razorpay in test mode and watch what you bought.
                    </p>
                </div>
                <div>
                    <h4>Store</h4>
                    <Link to="/home">All services</Link>
                    <Link to="/myfavourites">Favourites</Link>
                    <Link to="/addcart">Cart</Link>
                </div>
                <div>
                    <h4>Account</h4>
                    <Link to="/mypurchase">My purchases</Link>
                    <Link to="/orderhistory">Order history</Link>
                    <Link to="/aboutus">About this project</Link>
                    <Link to="/contactus">Contact</Link>
                </div>
                <p className="legal">© {new Date().getFullYear()} YouTube E-com Services · Portfolio project. Payments run in Razorpay test mode; no real charges.</p>
            </div>
        </footer>
    )
}
