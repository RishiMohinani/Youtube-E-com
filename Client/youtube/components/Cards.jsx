import axios from 'axios';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LuHeart } from 'react-icons/lu';
import { useCart } from '../src/context/CartContext';
import { Toast } from './SuccessToast';
import { ErrorToast } from './ErrorToast';
import { Price, categoryLabel } from './ui';

// Tally state for a service, in priority order: owned beats in-cart beats favourite.
export function useTally(id) {
  const { user } = useCart();
  const u = user[0];
  const owned = u.myitems?.some(({ _id }) => _id === id);
  const inCart = u.addcart?.some(({ _id }) => _id === id);
  const favourite = u.myfavourites?.some(({ _id }) => _id === id);
  return { owned, inCart, favourite };
}

export function Tally({ owned, inCart, favourite }) {
  if (owned) return <span className="tally"><span className="lamp lamp-owned" />Owned</span>;
  if (inCart) return <span className="tally"><span className="lamp lamp-cart" />In cart</span>;
  if (favourite) return <span className="tally"><span className="lamp lamp-fav" />Saved</span>;
  return null;
}

export default function ServiceCard({ service }) {
  const { _id: id, img, title, description, price, categorise } = service;
  const { setFav, setCartItems } = useCart();
  const { owned, inCart, favourite } = useTally(id);
  const [busy, setBusy] = useState(false);

  const toggleFavourite = async () => {
    setBusy(true);
    try {
      if (favourite) {
        await axios.post("/addfavourite/delete", { id });
        Toast('Removed from favourites', 1400);
        setFav((n) => n - 1);
      } else {
        const res = await axios.post("/addfavourite", { id });
        if (res.data !== 'save') throw new Error('not saved');
        Toast('Saved to favourites', 1300);
        setFav((n) => n + 1);
      }
    } catch {
      ErrorToast('Could not update favourites. Try again.', 2000);
    } finally {
      setBusy(false);
    }
  };

  const addToCart = async () => {
    setBusy(true);
    try {
      await axios.post('/addcart', { id });
      Toast('Added to your cart', 1300);
      setCartItems((n) => n + 1);
    } catch {
      ErrorToast('Could not add to cart. Try again.', 2000);
    } finally {
      setBusy(false);
    }
  };

  return (
    <article className="svc">
      <Link to={`/services/${id}`} className="svc-media" aria-label={title}>
        <img src={img} alt="" loading="lazy" />
        <Tally owned={owned} inCart={inCart} favourite={favourite} />
        <span className="l3" aria-hidden="true">
          <span className="tab-red">{categoryLabel(categorise)}</span>
          <span className="strap">{title}</span>
        </span>
      </Link>
      <button type="button" className="fav-btn" aria-pressed={!!favourite} disabled={busy}
        aria-label={favourite ? `Remove ${title} from favourites` : `Save ${title} to favourites`} onClick={toggleFavourite}>
        <LuHeart size={17} fill={favourite ? 'currentColor' : 'none'} />
      </button>
      <div className="svc-body">
        <p className="svc-desc">{description}</p>
        <div className="svc-meta">
          <Price price={price} />
          {owned ? <Link to="/mypurchase" className="btn btn-sm">Watch</Link>
            : inCart ? <Link to="/addcart" className="btn btn-sm">View cart</Link>
              : <button type="button" className="btn btn-sm btn-primary" disabled={busy} onClick={addToCart}>Add to cart</button>}
        </div>
      </div>
    </article>
  );
}
