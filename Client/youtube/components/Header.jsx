import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LuSearch, LuHeart, LuShoppingCart, LuUser, LuShoppingBag, LuReceipt, LuMoon, LuSun, LuLogOut } from 'react-icons/lu';
import axios from 'axios';
import { useCart } from '../src/context/CartContext';
import { Logo, avatarFallback } from './ui';

export default function Header() {
  const { cartItems, removeCookie, user, fav, LightMode, setLightMode, query, setQuery, setCategory } = useCart()
  const { firstName, lastName, email, profilePic } = user[0]
  const [menuOpen, setMenuOpen] = useState(false)
  const [draft, setDraft] = useState(query)
  const menuRef = useRef(null)
  // the budget hint only fits in the full-width search box
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 1400px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1400px)')
    const on = () => setWide(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  const navigate = useNavigate()

  // close the account menu on outside click or Escape
  useEffect(() => {
    if (!menuOpen) return
    const onClick = (e) => { if (!menuRef.current?.contains(e.target)) setMenuOpen(false) }
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onClick); document.removeEventListener('keydown', onKey) }
  }, [menuOpen])

  useEffect(() => setDraft(query), [query])

  const search = (e) => {
    e.preventDefault()
    setQuery(draft.trim())
    if (draft.trim()) setCategory('all')
    navigate('/home')
  }

  return (
    <header className="oa-bar">
      <div className="oa-wrap">
        <Link to="/home" aria-label="YouTube E-com Services home"><Logo /></Link>
        <nav className="oa-nav" aria-label="Main">
          <NavLink to="/home">Services</NavLink>
          <NavLink to="/mypurchase">My purchases</NavLink>
          <NavLink to="/orderhistory">Orders</NavLink>
          <NavLink to="/aboutus">About</NavLink>
          <NavLink to="/contactus">Contact</NavLink>
        </nav>

        <form className="oa-search" role="search" onSubmit={search}>
          <LuSearch size={16} aria-hidden="true" />
          <input type="search" value={draft} onChange={(e) => setDraft(e.target.value)}
            placeholder={wide ? 'Search services, or a budget like 2000' : 'Search'} aria-label="Search services" />
        </form>

        <div className="oa-bugs">
          <Link to="/myfavourites" className="bug" aria-label={`Favourites, ${fav} saved`}>
            <LuHeart size={16} aria-hidden="true" /><span className="n desk">{fav}</span>
          </Link>
          <Link to="/addcart" className="bug" aria-label={`Cart, ${cartItems} items`}>
            <span className={`lamp${cartItems > 0 ? ' live' : ''}`} aria-hidden="true" />
            <LuShoppingCart size={16} aria-hidden="true" /><span className="n">{cartItems}</span>
          </Link>
          <div ref={menuRef} style={{ position: 'relative' }}>
            <button type="button" className="bug" style={{ padding: 0, border: 0 }} aria-haspopup="menu" aria-expanded={menuOpen}
              aria-label="Account menu" onClick={() => setMenuOpen((o) => !o)}>
              <img src={profilePic} alt="" className="oa-avatar" onError={avatarFallback} />
            </button>
            {menuOpen && (
              <div className="oa-menu" role="menu" onClick={(e) => { if (e.target.closest('a')) setMenuOpen(false) }}>
                <div className="who"><b>{firstName} {lastName}</b><span className="oa-muted" style={{ fontSize: 14 }}>{email}</span></div>
                <hr />
                <Link role="menuitem" to="/myprofile"><LuUser size={16} />Profile</Link>
                <Link role="menuitem" to="/mypurchase"><LuShoppingBag size={16} />My purchases</Link>
                <Link role="menuitem" to="/orderhistory"><LuReceipt size={16} />Order history</Link>
                <Link role="menuitem" to="/myfavourites"><LuHeart size={16} />Favourites</Link>
                <button role="menuitemcheckbox" aria-checked={!!LightMode} type="button" className="item" onClick={() => setLightMode((d) => !d)}>
                  {LightMode ? <LuSun size={16} /> : <LuMoon size={16} />}{LightMode ? 'Light theme' : 'Dark theme'}
                </button>
                <hr />
                <button role="menuitem" type="button" className="item" onClick={() => axios.post('/logout').catch(() => {}).finally(() => removeCookie('session', { path: '/' }))}><LuLogOut size={16} />Log out</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
