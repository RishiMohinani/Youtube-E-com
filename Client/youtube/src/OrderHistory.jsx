import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from './context/CartContext';
import DisableScrollRestoration from '../components/DisableScrollRestoration';
import { Dialog, Empty, rupees } from '../components/ui';

const date = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function OrderHistory() {
  const { user } = useCart();
  const [selected, setSelected] = useState(null);
  const orders = [...(user[0].orderhistory || [])].reverse();

  DisableScrollRestoration()

  if (orders.length === 0) {
    return (
      <main className="oa-wrap oa-main">
        <h1 className="oa-h1" style={{ marginBottom: 24 }}>Order history</h1>
        <Empty title="No orders yet">Every checkout is listed here with its items and the amount paid.</Empty>
      </main>
    );
  }

  return (
    <main className="oa-wrap oa-main">
      <div className="oa-head">
        <h1 className="oa-h1">Order history<span className="count">{orders.length} {orders.length === 1 ? 'order' : 'orders'}</span></h1>
      </div>

      <div className="oa-panel" style={{ overflowX: 'auto' }}>
        <table className="oa-table">
          <thead>
            <tr><th scope="col">Date</th><th scope="col">Services</th><th scope="col">Items</th><th scope="col">Status</th><th scope="col" className="num">Paid</th><th scope="col"><span className="sr-only">Details</span></th></tr>
          </thead>
          <tbody>
            {orders.map((order, i) => (
              <tr key={order._id || i}>
                <td className="tnum">{date(order.createdAt)}</td>
                <td>
                  <span className="thumbs">{order.id?.slice(0, 4).map(({ _id, img }) => <img key={_id} src={img} alt="" />)}</span>
                  <span className="names">{order.id?.map((s) => s.title).join(', ')}</span>
                </td>
                <td className="tnum">{order.id?.length || 0}</td>
                <td><span className="chip chip-ok">Paid</span></td>
                <td className="num price" style={{ fontSize: 20 }}>{rupees(order.amount)}</td>
                <td><button type="button" className="btn btn-sm" onClick={() => setSelected(order)}>Details</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={!!selected} onClose={() => setSelected(null)} title="Order details">
        {selected && (
          <div style={{ display: 'grid', gap: 20 }}>
            <div className="sheet">
              <div className="row"><span className="k">Order date</span><span>{date(selected.createdAt)}</span></div>
              <div className="row"><span className="k">Order ID</span><span style={{ fontSize: 14 }}>{selected.orderId || selected._id}</span></div>
              <div className="row"><span className="k">Status</span><span className="chip chip-ok">Paid</span></div>
            </div>
            <div className="sheet">
              {selected.id?.map(({ _id, img, title, price }) => (
                <div key={_id} className="row" style={{ alignItems: 'center' }}>
                  <Link to={`/services/${_id}`} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <img src={img} alt="" style={{ width: 72, aspectRatio: '16 / 9', objectFit: 'cover', borderRadius: 3 }} />
                    <span>{title}</span>
                  </Link>
                  <span className="price" style={{ fontSize: 18 }}>{rupees(price / 2)}<s>{rupees(price)}</s></span>
                </div>
              ))}
              <div className="row total"><span>Paid (incl. GST)</span><span>{rupees(selected.amount)}</span></div>
            </div>
          </div>
        )}
      </Dialog>
    </main>
  );
}
