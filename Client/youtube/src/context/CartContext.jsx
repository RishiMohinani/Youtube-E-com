import axios from 'axios';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useNavigate } from 'react-router-dom';
import { CardSkeletons, Logo } from '../../components/ui';

// Create the Cart context
const CartContext = createContext();
// Create a provider component
export const CartProvider = ({ children }) => {
  const Navigate = useNavigate()
  // Header badges update here
  const [cartItems, setCartItems] = useState(0);
  const [fav, setFav] = useState(0)
  // open for the review modal
  const [open, setOpen] = useState(false)
  // full catalogue; filtering and search happen on the services page
  const [services, setServices] = useState([]);
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  // USER data
  const [user, setUser] = useState();
  // review added
  const [add, setAdd] = useState(0)
  const [isExploding, setIsExploding] = useState(false);
  // true = dark theme (name kept from the stored `lightMode` field)
  const [LightMode, setLightMode] = useState()
  // items bought in the latest checkout, marked "new" on My Purchases
  const [LengthCart, setLengthCart] = useState([])

  const [cookies, setCookie, removeCookie] = useCookies(['session']);

  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState("Default")

  // Fetch services (again after a review is added, since reviews live on the products)
  useEffect(() => {
    axios.post("/services")
      .then(({ data }) => setServices(data))
      .catch((error) => console.error("Error fetching services:", error))
  }, [add]);

  // Fetch user data
  const fetchData = async () => {
    try {
      if (cookies && cookies.session != undefined) {
        const userDetails = await axios.post("/addcart/user");
        const current = userDetails.data?.[0]
        if (current) {
          setUser(userDetails.data);
          setFav(current.myfavourites.length);
          setCartItems(current.addcart.length);
          setLightMode(current.lightMode)
        }
      } else {
        Navigate("/login")
      }
    } catch (error) {
      // expired or invalid login: drop the token and send the user back to login
      if (error.response?.status === 401) {
        removeCookie('session', { path: '/' })
        Navigate("/login")
      }
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  // apply the theme to the whole document, so the shell and browser surfaces follow it
  useEffect(() => {
    document.documentElement.dataset.theme = LightMode ? 'dark' : 'light'
  }, [LightMode])

  // save the theme only once a user is loaded and the mode differs from what is stored
  useEffect(() => {
    if (!user?.[0] || LightMode === undefined || LightMode === user[0].lightMode) return
    axios.post("/light", { mode: LightMode })
      .then(() => setUser(([u]) => [{ ...u, lightMode: LightMode }]))
      .catch((error) => console.error("Error saving theme:", error))
  }, [LightMode, user])

  useEffect(() => {
    fetchData();
  }, [cookies, cartItems, fav, add]);

  return (
    <CartContext.Provider value={{ cartItems, setCartItems, services, setServices, user, setUser, cookies, removeCookie, fav, setFav, open, setOpen, setAdd, isExploding, setIsExploding, LightMode, setLightMode, LengthCart, setLengthCart, sort, setSort, category, setCategory, query, setQuery }}>
      {/* pages read user[0], so wait until the user has loaded */}
      {loading || !user?.[0] ?
        <>
          <div className="oa-bar"><div className="oa-wrap"><Logo /></div></div>
          <main className="oa-wrap oa-main"><CardSkeletons /></main>
        </>
        : children}
    </CartContext.Provider >
  );
};

// Custom hook to use the Cart context
export const useCart = () => {
  return useContext(CartContext);
};
