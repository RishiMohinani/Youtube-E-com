import { useMemo } from "react";
import Card from "../components/Cards.jsx";
import { useCart } from "./context/CartContext.jsx";
import { CATEGORIES, CardSkeletons, Empty } from "../components/ui.jsx";

const SORTS = {
  Default: null,
  Accending: (a, b) => a.price - b.price,
  Descending: (a, b) => b.price - a.price,
};

export default function ServiceList() {
  const { services, sort, setSort, category, setCategory, query, setQuery } = useCart();

  const shown = useMemo(() => {
    let list = services;
    if (category !== 'all') list = list.filter((s) => s.categorise === category);
    const q = query.trim();
    if (q) {
      const budget = q.match(/\d+/);
      // a number searches by budget: displayed (discounted) price under that amount
      list = budget
        ? list.filter((s) => s.price / 2 < Number(budget[0]))
        : list.filter((s) => `${s.title} ${s.categorise}`.toLowerCase().includes(q.toLowerCase()));
    }
    return SORTS[sort] ? [...list].sort(SORTS[sort]) : list;
  }, [services, category, query, sort]);

  const heading = query ? `Results for “${query}”` : category === 'all' ? 'All services' : CATEGORIES.find(([v]) => v === category)?.[1];

  return (
    <>
      <div className="oa-rundown">
        <div className="oa-wrap">
          <div className="oa-tabs" role="group" aria-label="Filter by category">
            <button type="button" className="tab" aria-pressed={category === 'all'} onClick={() => setCategory('all')}>All</button>
            {CATEGORIES.map(([value, label]) => (
              <button key={value} type="button" className="tab" aria-pressed={category === value} onClick={() => setCategory(value)}>{label}</button>
            ))}
          </div>
          <label className="sr-only" htmlFor="sort">Sort</label>
          <select id="sort" className="select" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="Default">Sort: Featured</option>
            <option value="Accending">Price: low to high</option>
            <option value="Descending">Price: high to low</option>
          </select>
        </div>
      </div>

      <main className="oa-wrap oa-main">
        <div className="oa-head">
          <h1 className="oa-h1">{heading}<span className="count">{shown.length} {shown.length === 1 ? 'service' : 'services'} · 50% off every listing</span></h1>
          {query && <button type="button" className="btn btn-sm" onClick={() => setQuery('')}>Clear search</button>}
        </div>

        {services.length === 0 ? <CardSkeletons /> : shown.length === 0 ? (
          <Empty title="Nothing on this channel" action={null}>
            No service matches {query ? `“${query}”` : 'this category'}.{' '}
            <button type="button" className="oa-link" style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', textDecoration: 'underline', textDecorationColor: 'var(--red)' }}
              onClick={() => { setQuery(''); setCategory('all') }}>Show all services</button>
          </Empty>
        ) : (
          <div className="oa-cards">
            {shown.map((s) => <Card key={s._id} service={s} />)}
          </div>
        )}
      </main>
    </>
  );
}
