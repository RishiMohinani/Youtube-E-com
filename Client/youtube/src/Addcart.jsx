import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from 'react-router-dom';
import { LuTrash2, LuLock } from 'react-icons/lu';
import { useCart } from './context/CartContext';
import { ErrorToast } from '../components/ErrorToast';
import { Toast } from '../components/SuccessToast';
import DisableScrollRestoration from '../components/DisableScrollRestoration';
import { Empty, rupees } from '../components/ui';

export default function Cart() {
  const { setCartItems, user, setIsExploding, setLengthCart } = useCart();
  const [UserCard, setUserCard] = useState([]);
  const [paying, setPaying] = useState(false);
  const navigate = useNavigate()
  const { firstName, lastName, email, number, addcart } = user[0]

  // Same formula the server uses to price the order (server/pricing.js)
  const subtotal = UserCard.reduce((acc, item) => acc + item.price, 0);
  const discount = Math.ceil(subtotal / 2);
  const GST = subtotal === 0 ? 0 : Math.floor((subtotal / 2) * 0.18);
  const total = Math.floor((subtotal / 2) + GST);

  DisableScrollRestoration()
  useEffect(() => {
    setUserCard(addcart || []);
  }, [user]);

  useEffect(() => {
    setCartItems(UserCard.length || 0);
  }, [UserCard, setCartItems]);

  async function del(id) {
    try {
      await axios.post(`/addcart/delete/${id}`);
      Toast('Removed from cart', 1200)
      setUserCard(prev => prev.filter(d => d._id !== id));
    } catch (error) {
      ErrorToast('Could not remove that item. Try again.', 2000)
      console.error("Error deleting item:", error);
    }
  }

  async function handleRazorpayPayment() {
    setPaying(true)
    try {
      // the server prices the order from the cart stored in the database
      const { data: order } = await axios.post("/create-order");
      const razorpay = new window.Razorpay({
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_wh5dAj2ZhVsw97", // must match RAZORPAY_KEY_ID on the server
        amount: order.amount,
        currency: "INR",
        name: "YouTube E-com Services",
        description: "Test transaction",
        order_id: order.id,
        handler: async function (response) {
          try {
            const productIds = UserCard.map(({ _id }) => _id);
            // the server verifies Razorpay's signature before recording the purchase
            const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = response;
            await axios.post("/addcart/purchase", { razorpay_order_id, razorpay_payment_id, razorpay_signature });
            setLengthCart(productIds)
            setUserCard([]);
            setCartItems(0)
            setIsExploding(true)
            navigate('/mypurchase')
            Toast("Payment received. Your services are ready to watch.", 3500)
            setTimeout(() => setIsExploding(false), 5000)
          } catch (error) {
            ErrorToast('Payment could not be confirmed. Contact us if you were charged.', 4000)
            console.error("Error finalizing purchase:", error);
          }
        },
        modal: { ondismiss: () => setPaying(false) },
        prefill: { name: `${firstName} ${lastName}`, email: `${email}`, contact: `${number}` },
        theme: { color: "#E00020" },
      });
      razorpay.open();
    } catch (error) {
      setPaying(false)
      ErrorToast('Could not start the payment. Please try again.', 2000)
      console.error("Error initializing Razorpay payment:", error);
    }
  }

  if (UserCard.length === 0) {
    return (
      <main className="oa-wrap oa-main">
        <h1 className="oa-h1" style={{ marginBottom: 24 }}>Cart</h1>
        <Empty title="Your cart is empty">Add a service from the catalogue and it will show up here, ready to check out.</Empty>
      </main>
    );
  }

  return (
    <main className="oa-wrap oa-main">
      <div className="oa-head">
        <h1 className="oa-h1">Cart<span className="count">{UserCard.length} {UserCard.length === 1 ? 'service' : 'services'}</span></h1>
        <Link to="/home" className="oa-link">Continue browsing</Link>
      </div>

      <div className="oa-grid">
        <ul className="cart-list" aria-label="Services in your cart">
          {UserCard.map(({ _id, img, title, price }) => (
            <li key={_id} className="oa-panel cart-row">
              <Link to={`/services/${_id}`} className="cart-thumb"><img src={img} alt="" /></Link>
              <div className="cart-info">
                <Link to={`/services/${_id}`} className="oa-h3">{title}</Link>
              </div>
              <span className="price">{rupees(price / 2)}<s>{rupees(price)}</s></span>
              <button type="button" className="btn btn-icon btn-quiet" onClick={() => del(_id)} aria-label={`Remove ${title} from cart`}>
                <LuTrash2 size={18} />
              </button>
            </li>
          ))}
        </ul>

        <aside className="checkout on-dark" aria-labelledby="summary-h">
          <h2 id="summary-h" className="oa-h2" style={{ color: '#fff' }}>Order rundown</h2>
          <div className="sheet" style={{ marginTop: 16 }}>
            {UserCard.map(({ _id, title, price }) => (
              <div key={_id} className="row"><span className="k">{title}</span><span>{rupees(price)}</span></div>
            ))}
            {UserCard.length > 1 && <div className="row"><span className="k">Subtotal</span><span>{rupees(subtotal)}</span></div>}
            <div className="row"><span className="k">Discount (50% off)</span><span>−{rupees(discount)}</span></div>
            <div className="row"><span className="k">GST (18%)</span><span>{rupees(GST)}</span></div>
            <div className="row total"><span>Total</span><span>{rupees(total)}</span></div>
          </div>
          <button type="button" className="btn btn-primary btn-lg btn-block" style={{ marginTop: 20 }} onClick={handleRazorpayPayment} disabled={paying}>
            {paying ? <span className="spin" /> : <LuLock size={16} />}Pay {rupees(total)}
          </button>
          <p style={{ marginTop: 12, fontSize: 14, color: 'var(--ink-3)' }}>Razorpay test mode: use a test card, nothing is charged.</p>
        </aside>
      </div>
    </main>
  );
}
