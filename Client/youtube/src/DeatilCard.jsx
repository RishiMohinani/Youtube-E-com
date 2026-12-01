import axios from 'axios';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { LuArrowLeft, LuShoppingCart, LuPencil, LuPlay } from 'react-icons/lu';
import { useCart } from './context/CartContext';
import ReviewPage from './Review';
import WriteReviewPage from './CreateReview';
import { Toast } from '../components/SuccessToast';
import { ErrorToast } from '../components/ErrorToast';
import DisableScrollRestoration from '../components/DisableScrollRestoration';
import { Tally, useTally } from '../components/Cards';
import { Dialog, Empty, Price, Stars, categoryLabel } from '../components/ui';

export default function ServiceDetail() {
    const { services, setCartItems, open, setOpen } = useCart();
    const { id } = useParams();
    const navigate = useNavigate();
    const [busy, setBusy] = useState(false);
    const { owned, inCart, favourite } = useTally(id);
    const service = services.find(({ _id }) => _id === id);

    DisableScrollRestoration()

    const addToCart = async () => {
        setBusy(true);
        try {
            await axios.post('/addcart', { id });
            Toast('Added to your cart', 1300)
            setCartItems((n) => n + 1);
        } catch (error) {
            ErrorToast('Could not add to cart. Try again.', 2000)
            console.error('Error adding to cart:', error);
        } finally {
            setBusy(false);
        }
    };

    if (services.length === 0) return <main className="oa-wrap oa-main"><div className="skel" style={{ aspectRatio: '16 / 9', maxWidth: 900 }} /></main>;
    if (!service) return <main className="oa-wrap oa-main"><Empty title="This service is off the air">It may have been removed from the catalogue.</Empty></main>;

    const reviews = service.reviews || [];
    const average = reviews.length ? reviews.reduce((a, r) => a + (Number(r.rating) || 0), 0) / reviews.length : 0;

    return (
        <main className="oa-wrap oa-main">
            <button type="button" className="btn btn-quiet btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: 16 }}>
                <LuArrowLeft size={16} />Back
            </button>

            <div className="oa-grid detail">
                <div className="detail-media">
                    <div className="svc-media" style={{ borderRadius: 'var(--radius)' }}>
                        <img src={service.img} alt="" />
                        <Tally owned={owned} inCart={inCart} favourite={favourite} />
                        <span className="l3 l3-lg l3-enter">
                            <span className="tab-red">{categoryLabel(service.categorise)}</span>
                            <span className="strap">{service.title}</span>
                        </span>
                    </div>
                </div>

                <aside className="detail-buy oa-panel">
                    <h1 className="oa-h2">{service.title}</h1>
                    <p className="oa-muted" style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                        <Stars value={average} />
                        <span className="tnum">{reviews.length ? `${average.toFixed(1)} · ${reviews.length} ${reviews.length === 1 ? 'review' : 'reviews'}` : 'No reviews yet'}</span>
                    </p>
                    <div style={{ margin: '20px 0 6px' }}><Price price={service.price} large /></div>
                    <p className="oa-muted" style={{ fontSize: 14 }}>50% off the list price · 18% GST added at checkout</p>
                    <div style={{ display: 'grid', gap: 10, marginTop: 20 }}>
                        {owned ? (
                            <>
                                <Link to="/mypurchase" className="btn btn-primary btn-lg btn-block"><LuPlay size={18} />Watch in My purchases</Link>
                                <button type="button" className="btn btn-lg btn-block" onClick={() => setOpen(true)}><LuPencil size={16} />Write a review</button>
                            </>
                        ) : inCart ? (
                            <Link to="/addcart" className="btn btn-primary btn-lg btn-block"><LuShoppingCart size={18} />In your cart · Check out</Link>
                        ) : (
                            <button type="button" className="btn btn-primary btn-lg btn-block" disabled={busy} onClick={addToCart}>
                                {busy ? <span className="spin" /> : <LuShoppingCart size={18} />}Add to cart
                            </button>
                        )}
                    </div>
                </aside>

                <section className="detail-copy">
                    <p className="oa-lede" style={{ fontSize: 18 }}>{service.description}</p>
                    {service.key?.map(({ title, info }, i) => (
                        <div key={i} className="detail-key">
                            <h2 className="oa-h3">{title}</h2>
                            <ul>{info.map((line, j) => <li key={j}>{line}</li>)}</ul>
                        </div>
                    ))}
                </section>
            </div>

            <ReviewPage data={reviews} />

            <Dialog open={open} onClose={() => setOpen(false)} title="Write a review">
                <WriteReviewPage id={id} />
            </Dialog>
        </main>
    );
}
