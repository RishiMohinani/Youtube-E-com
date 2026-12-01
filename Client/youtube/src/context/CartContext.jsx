import axios from 'axios';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useNavigate } from 'react-router-dom';
import ShimmerHeader from '../../ShimmerEffect/ShimmerHeader'
import ShimmerContent from '../../ShimmerEffect/ShimmerContent'

// Create the Cart context
const CartContext = createContext();
// Create a provider component
export const CartProvider = ({ children }) => {
  // navigate
  const Navigate = useNavigate()
  // Header badges update here
  const [cartItems, setCartItems] = useState(0); // Initialize with a default value of 0
  const [fav, setFav] = useState(0)
  // open for the review modal
  const [open, setOpen] = useState(false)
  // Services products
  const [services, setServices] = useState([]);
  // USER data
  const [user, setUser] = useState();
  // review added
  const [add, setAdd] = useState(0)
  // isExploding
  const [isExploding, setIsExploding] = useState(false);
  // light mode
  const [LightMode, setLightMode] = useState()
  // before purchase items lenght
  const [LengthCart, setLengthCart] = useState([])

  const [cookies, setCookie, removeCookie] = useCookies(['token']);

  const [loading, setLoading] = useState(true);
  // sorting update here
  const [sort, setSort] = useState("Default")

  // Fetch services (again after a review is added, since reviews live on the products)
  useEffect(() => {
    axios.post("/services").then(({ data: servicesData }) => {
      let Status = [...servicesData].slice(0, 3).map(p => ({ ...p, status: "New", color: "primary" }))
      let Status2 = [...servicesData].slice(3, 6).map(p => ({ ...p, status: "Trending🔥", color: "warning" }))
      servicesData.splice(0, 6, ...Status.concat(Status2))
      setServices(servicesData);
    }).catch((error) => console.error("Error fetching services:", error))
  }, [add]);

  // Fetch user data
  const fetchData = async () => {
    try {
      if (cookies && cookies.token != undefined) {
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
        removeCookie('token', { path: '/' })
        Navigate("/login")
      }
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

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
    <CartContext.Provider value={{ cartItems, setCartItems, services, setServices, user, setUser, cookies, removeCookie, fav, setFav, open, setOpen, setAdd, isExploding, setIsExploding, LightMode, setLightMode, LengthCart, setLengthCart, sort, setSort }}>
      {/* pages read user[0], so wait until the user has loaded */}
      {loading || !user?.[0] ?
        <>
          <ShimmerHeader />
          <ShimmerContent />
        </>
        : children}
    </CartContext.Provider >
  );
};

// Custom hook to use the Cart context
export const useCart = () => {
  return useContext(CartContext);
};
