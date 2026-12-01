import { useCart } from './context/CartContext'
import Card from '../components/Cards';
import DisableScrollRestoration from '../components/DisableScrollRestoration';
import { Empty } from '../components/ui';

export default function Favourites() {
  const { user, services } = useCart()
  // use the live catalogue entry so prices and reviews stay current
  const favourites = [...(user[0].myfavourites || [])].reverse().map((f) => services.find((s) => s._id === f._id) || f)
  DisableScrollRestoration()

  return (
    <main className="oa-wrap oa-main">
      <div className="oa-head">
        <h1 className="oa-h1">Favourites<span className="count">{favourites.length} saved</span></h1>
      </div>
      {favourites.length === 0
        ? <Empty title="No favourites yet">Tap the heart on any service to keep it here for later.</Empty>
        : <div className="oa-cards">{favourites.map((s) => <Card key={s._id} service={s} />)}</div>}
    </main>
  );
}
