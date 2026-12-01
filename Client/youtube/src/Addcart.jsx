import '@fortawesome/fontawesome-free/css/all.min.css';
import React, { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import axios from "axios";
import { Button } from "react-bootstrap";
import { MDBCard, MDBCardBody, MDBCardImage, MDBCol, MDBIcon, MDBRow, MDBTypography } from "mdb-react-ui-kit";
import { Container } from '@mui/material';
import { useCart } from './context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { AiOutlineShoppingCart } from "react-icons/ai";
import { ErrorToast } from '../components/ErrorToast';
import { Toast } from '../components/SuccessToast';
import DisableScrollRestoration from '../components/DisableScrollRestoration';

export default function Basic() {
  const { setCartItems, user, setIsExploding, LightMode, setLengthCart } = useCart();
  const [UserCard, setUserCard] = useState([]);
  const [cookies] = useCookies();
  const navigate = useNavigate()
  const { firstName, lastName, email, number, addcart } = user[0]

  // Calculate the cart totals
  const subtotal = UserCard.reduce((acc, item) => acc + item.price, 0);
  const GST = subtotal === 0 ? 0 : Math.floor((subtotal / 2) * 0.18); // Fixed GST cost
  const total = Math.floor((subtotal / 2) + GST);

  DisableScrollRestoration()
  useEffect(() => {
    if (user && user[0]) {
      setUserCard(addcart || []);
    }
  }, [user]);

  useEffect(() => {
    setCartItems(UserCard.length || 0);
  }, [UserCard, setCartItems]);

  async function del(id) {
    try {
      await axios.post(`/addcart/delete/${id}`, { cookies });
      ErrorToast('Deleted', 1200)
      setUserCard(prevUserCard => prevUserCard.filter(d => d._id !== id));
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  }

  // PAYMENT GATEWAY START
  async function handleRazorpayPayment() {
    try {
      // Step 1: Create an order on the server
      // the server prices the order from the cart stored in the database
      const { data: order } = await axios.post("/create-order");
      // Step 2: Configure Razorpay options
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_wh5dAj2ZhVsw97", // must match RAZORPAY_KEY_ID on the server
        amount: order.amount,
        currency: "INR",
        name: "Youtube E-com Services",
        description: "Test Transaction",
        order_id: order.id,
        handler: async function (response) {
          // Step 3: Log order details after payment
          // On payment success
          try {
            const productIds = UserCard.map(({ _id }) => _id);
            // Log the details before sending the purchase request
            // the server verifies Razorpay's signature before recording the purchase
            const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = response;
            await axios.post("/addcart/purchase", { razorpay_order_id, razorpay_payment_id, razorpay_signature });
            setLengthCart(productIds)
            setUserCard([]);
            setCartItems(0)
            setIsExploding((previousState) => !previousState)
            navigate('/mypurchase')
            Toast("🥳New Items Added🎉", 3500)
            setTimeout(() => {
              setIsExploding((previousState) => !previousState)
            }, 5000)
          } catch (error) {
            ErrorToast('Payment could not be confirmed. Contact us if you were charged.', 4000)
            console.error("Error finalizing purchase:", error);
          }
        },
        prefill: {
          name: `${firstName} ${lastName}`,
          email: `${email}`,
          contact: `${number}`,
        },
        theme: {
          color: "#3399cc",
        },
      };
      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      ErrorToast('Could not start the payment. Please try again.', 2000)
      console.error("Error initializing Razorpay payment:", error);
    }
  }

  if (UserCard.length === 0) {
    return (
      <section className="h-[550px] bg-[length:100%_100%] bg-no-repeat bg-center bg-[url('https://www.pngkey.com/png/detail/365-3654131_cart-empty-image-your-cart-is-empty.png')]">
        <Container className="py-5">
          <div className="text-center my-40 align-items-center">
            <h5 className='text-red-500 text-7xl mb-5 font-bold d-flex justify-content-center font-mono'><AiOutlineShoppingCart />Your cart is empty now</h5>
            <Link to={'/home'}>
              <Button className='bg-primary hover:opacity-[0.9]'>Continue Browsing</Button>
            </Link>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <Container className="mt-4 mb-5">
      <MDBRow className="justify-content-center align-items-center">
        <MDBCol>
          <MDBCard className={`shadow-2xl transition ease-in-out delay-300 ${LightMode ? "bg-gray-600" : "bg-white"} ${LightMode ? "text-white" : "text-dark"} ${LightMode && "hover:shadow-[0_0px_22px_2px_rgba(220,255,0,0.9)]"}`}>
            <MDBCardBody className="px-4">
              <MDBRow>
                <MDBCol lg="7">
                  {/* <MDBTypography tag="h5" className='mb-3 peer'> */}
                  <Link to="/home" className={`block pb-3 text-lg font-semibold transition easy-in-out hover:font-bold hover:scale-[1.02] ${LightMode && "hover:text-cyan-300"}`}>
                    <MDBIcon fas icon="long-arrow-alt-left" /> Continue shopping
                  </Link>
                  {/* </MDBTypography> */}
                  <hr />
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                      <p className="my-2 text-xl font-bold">Shopping cart</p>
                      <p className="text-xl font-mono">You have <span className='font-extrabold text-red-500 text-2xl'>{UserCard.length}</span> items in your cart :</p>
                    </div>
                  </div>
                  {UserCard.map(({ _id, img, title, price }) => (
                    <MDBCard className="mb-3 transition ease-in-out hover:scale-[1.02]" key={_id}>
                      <MDBCardBody className={`border-1 ${LightMode ? "bg-gray-800" : "bg-light"} text-${LightMode ? "white" : "dark"}`}>
                        <div className="d-flex justify-content-between">
                          <div className="d-flex flex-row align-items-center">
                            <MDBCardImage src={img} fluid className="rounded-3" style={{ width: "75px", height: "60px" }} alt={title} />
                            <div className="ms-3">
                              <MDBTypography tag="h5">
                                <b>{title}</b>
                              </MDBTypography>
                            </div>
                          </div>
                          <div className="d-flex flex-row align-items-center">
                            <div style={{ width: "80px" }}>
                              <MDBTypography tag="h5" className="mb-0">
                                <i><span className='text-red-500 font-semibold'>₹{Math.floor(price / 2).toLocaleString('en-IN')}</span><br /><span className='line-through'>₹{Math.floor(price).toLocaleString('en-IN')}</span></i>
                              </MDBTypography>
                            </div>
                            <MDBIcon fas icon="trash-alt" className='py-1 px-2 border-0 rounded text-slate-50 bg-slate-900 transition ease-in-out cursor-pointer text-xl hover:bg-red-600 hover:scale-110 hover:showdow-2xl' onClick={() => del(_id)} />
                          </div>
                        </div>
                      </MDBCardBody>
                    </MDBCard>
                  ))}
                </MDBCol>
                {/* PAYEMENT SELECTION */}
                <MDBCol lg="5">
                  <MDBCard className="bg-dark text-white rounded-3 h-100">
                    <MDBCardBody>
                      <h5 className="mb-3 text-3xl font-extrabold text-center text-green-500">
                        Payment Options
                      </h5>
                      <hr />
                      <div className="d-flex justify-content-between mt-4 text-3xl font-bold">
                        <p className="mb-4 flex justify-between">Items :</p>
                        <p className="mb-4 flex justify-between">Prices :</p>
                      </div>
                      {UserCard?.map(({ title, price }, index) => (
                        <div key={index} className="d-flex justify-content-between mb-2 text-xl">
                          <p className="mb-4 flex justify-between">- {title}</p>
                          <p className="mb-4 flex justify-between">₹{Math.floor(price / 2).toLocaleString('en-IN')}</p>
                        </div>
                      ))}
                      <hr />
                      <div className="d-flex justify-content-between mt-3 text-lg">
                        <p className="mb-4">GST 18% :</p>
                        <p className="mb-4">{"₹" + GST.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="d-flex justify-content-between text-xl">
                        <p className="mb-4">Subtotal</p>
                        <p className="mb-4 line-through font-bold">{"₹" + subtotal.toLocaleString('en-IN')}</p>
                      </div>
                      <hr />
                      <div className="d-flex justify-content-between mt-3">
                        <p className="mb-4">Applied Coupen</p>
                        <p className='text-red-500 text-xl font-extrabold'>50% OFF</p>
                      </div>
                      <div className="d-flex justify-content-between text-2xl">
                        <p className="mb-4">Total (Incl. taxes)</p>
                        <p className="mb-4 text-green-500 font-bold">{"₹" + Math.floor(total).toLocaleString('en-IN')}</p>
                      </div>
                      <div className="text-center mt-3">
                        <Button className="bg-red-600 border-0 text-xl px-5 py-3 hover:bg-green-600 transition ease-in-out duration-300 delay-200 hover:scale-[1.02]" onClick={handleRazorpayPayment}>
                          <span>
                            Place Order
                            <i className="fas fa-long-arrow-alt-right ms-2"></i>
                          </span>
                        </Button>
                      </div>
                    </MDBCardBody>
                  </MDBCard>
                </MDBCol>
              </MDBRow>
            </MDBCardBody>
          </MDBCard>
        </MDBCol>
      </MDBRow>
    </Container>
  );
}
