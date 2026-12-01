import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import MobileOnly from '../components/MobileOnly.jsx';
import { Outlet } from 'react-router-dom';
import { Suspense } from 'react';
import { CardSkeletons } from '../components/ui.jsx';

export default function Layout() {
    return (
        <>
            <Header />
            <Suspense fallback={<main className="oa-wrap oa-main"><CardSkeletons /></main>}>
                <Outlet />
            </Suspense>
            <Footer />
            <MobileOnly />
        </>
    );
}
