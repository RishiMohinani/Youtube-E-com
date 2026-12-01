import { NavLink } from 'react-router-dom';
import { LuHouse, LuShoppingBag, LuReceipt, LuUser } from 'react-icons/lu';

// Bottom tab bar on small screens; the top bar keeps search, cart and favourites.
export default function MobileTabBar() {
  const items = [
    ['/home', 'Services', LuHouse],
    ['/mypurchase', 'Purchases', LuShoppingBag],
    ['/orderhistory', 'Orders', LuReceipt],
    ['/myprofile', 'Profile', LuUser],
  ];
  return (
    <nav className="oa-tabbar" aria-label="Main">
      {items.map(([to, label, Icon]) => (
        <NavLink key={to} to={to}><Icon size={20} aria-hidden="true" />{label}</NavLink>
      ))}
    </nav>
  );
}
