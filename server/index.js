require("dotenv").config();
const crypto = require('crypto')
const mongoose = require('mongoose')
const express = require('express')
const cors = require('cors')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const cookieParser = require('cookie-parser')
const Razorpay = require("razorpay");
const user = require('./models/user')
const cards = require("./models/cards")
const UserDetails = require("./models/UserDetails")
const sendOtpEmail = require('./mailer');
const signupMail = require('./SignupMail')
const { cartTotal } = require('./pricing')

const app = express()
const PORT = process.env.PORT || 3000
const CLIENT_ORIGINS = (process.env.CLIENT_ORIGIN || 'http://localhost:5173').split(',')
// never send these to the browser
const PRIVATE_FIELDS = '-password -resetOtp -resetOtpExpires'

app.use(cors({
    origin: CLIENT_ORIGINS,
    methods: ["POST", "GET", "DELETE", "PATCH"],
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())

mongoose.connect(process.env.DB)
    .then(() => console.log("Database connected"))
    .catch((err) => {
        console.error("Database connection failed:", err.message)
        process.exit(1)
    })

const razorpayInstance = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_SECRET,
});

// Wraps async handlers so every failure answers the request instead of hanging or crashing the server.
const handle = (fn) => async (req, res) => {
    try {
        await fn(req, res)
    } catch (error) {
        console.error(`${req.method} ${req.path}:`, error)
        if (!res.headersSent) res.status(500).send('server_error')
    }
}

const isId = (id) => typeof id === 'string' && mongoose.Types.ObjectId.isValid(id)
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Reads the login token from the cookie (sent with credentials) or the legacy `cookies` body field.
const requireUser = async (req, res, next) => {
    try {
        const bearer = req.headers.authorization?.match(/^Bearer (.+)$/)?.[1]
        const token = bearer || req.cookies?.token || req.body?.cookies?.token
        let payload
        try {
            payload = jwt.verify(token, process.env.JWT_SECRET)
        } catch {
            return res.status(401).send('unauthorized')
        }
        // reset tokens can't log in; old tokens signed with a bare email string are rejected too
        if (typeof payload !== 'object' || payload.purpose) return res.status(401).send('unauthorized')
        const User = await user.findOne({ email: payload.email })
        if (!User) return res.status(401).send('unauthorized')
        req.user = User
        next()
    } catch (error) {
        console.error('auth:', error)
        res.status(500).send('server_error')
    }
}

const hashPassword = (password) => bcrypt.hash(password, 10)

// LOGIN
app.post('/login', handle(async (req, res) => {
    const { email, password } = req.body
    if (typeof email !== 'string' || typeof password !== 'string') return res.send('Invalid credentials')
    const User = await user.findOne({ email })
    if (!User || !(await bcrypt.compare(password, User.password))) {
        return res.send('Invalid credentials')
    }
    // the client stores this token itself (see Login.jsx)
    res.send(jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '28d' }))
}))

// SIGN UP
app.post('/signup', handle(async (req, res) => {
    const { firstName, lastName, number, email, gender, password } = req.body
    if (typeof email !== 'string' || typeof password !== 'string' || password.length < 6) {
        return res.status(400).send('invalid_data')
    }
    if (await user.exists({ email })) return res.send("user_already_exist")
    const profilePic = gender == "Male" ? "https://yt3.ggpht.com/a/AATXAJzFE_5zKBk19JRw6RbSvLseEhNrI0W5qfPjoQ=s900-c-k-c0xffffffff-no-rj-mo" : "https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-chat/ava1-bg.webp"
    await user({ profilePic, firstName, lastName, email, gender, number, password: await hashPassword(password) }).save()
    signupMail(email, firstName, lastName)
    res.send('signup_done')
}))

// PRODUCTS
app.post("/services", handle(async (req, res) => {
    const { categorise } = req.body || {}
    const filter = typeof categorise === 'string' && categorise !== 'all' ? { categorise } : {}
    res.send(await cards.find(filter))
}))

app.post("/search", handle(async (req, res) => {
    const { value } = req.body
    if (typeof value !== 'string') return res.send([])
    const num = value.match(/\d+/)
    if (num) {
        // displayed prices are half the stored price
        return res.send(await cards.find({ price: { $lt: Number(num[0]) * 2 } }))
    }
    const pattern = { $regex: escapeRegex(value), $options: "i" }
    res.send(await cards.find({ $or: [{ categorise: pattern }, { title: pattern }] }))
}))

// CART
app.post("/addcart", requireUser, handle(async (req, res) => {
    const { id } = req.body
    if (!isId(id)) return res.status(400).send('invalid_id')
    await user.updateOne({ _id: req.user._id }, { $addToSet: { addcart: id } })
    res.send('ok')
}))

app.post("/addcart/user", requireUser, handle(async (req, res) => {
    const User = await user.find({ _id: req.user._id }).select(PRIVATE_FIELDS)
        .populate("addcart").populate("myitems").populate("myfavourites").populate('orderhistory.id')
    res.send(User)
}))

app.post("/addcart/delete/:id", requireUser, handle(async (req, res) => {
    const { id } = req.params
    if (!isId(id)) return res.status(400).send('invalid_id')
    res.send(await user.updateOne({ _id: req.user._id }, { $pull: { addcart: id } }))
}))

// PAYMENT: the amount always comes from the user's cart in the database, never from the browser.
app.post("/create-order", requireUser, handle(async (req, res) => {
    const { addcart } = await user.findById(req.user._id).populate('addcart')
    if (!addcart.length) return res.status(400).json({ error: 'cart_empty' })
    const order = await razorpayInstance.orders.create({
        amount: cartTotal(addcart) * 100, // paise
        currency: "INR",
        receipt: `rcpt_${Date.now()}`,
        notes: { userId: String(req.user._id) },
    });
    res.status(200).json(order);
}))

app.post("/addcart/purchase", requireUser, handle(async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body
    if (![razorpay_order_id, razorpay_payment_id, razorpay_signature].every(v => typeof v === 'string')) {
        return res.status(400).send('payment_missing')
    }
    const expected = crypto.createHmac('sha256', process.env.RAZORPAY_SECRET)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`).digest('hex')
    if (expected.length !== razorpay_signature.length ||
        !crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(razorpay_signature))) {
        return res.status(400).send('payment_invalid')
    }
    const order = await razorpayInstance.orders.fetch(razorpay_order_id)
    if (order.notes?.userId !== String(req.user._id)) return res.status(400).send('payment_invalid')

    const User = await user.findById(req.user._id).populate('addcart')
    if (User.orderhistory.some(o => o.orderId === razorpay_order_id)) return res.send('ok') // already recorded
    const items = User.addcart.map(c => c._id)
    const amount = cartTotal(User.addcart)
    if (amount * 100 !== order.amount) return res.status(400).send('cart_changed')

    await user.updateOne({ _id: User._id }, {
        $addToSet: { myitems: { $each: items } },
        $set: { addcart: [], newItems: items },
        $push: { orderhistory: { amount, id: items, orderId: razorpay_order_id } },
    })
    res.send('ok')
}))

// PASSWORD RESET: OTP is emailed, stored hashed, and only exchanged for a short-lived reset token.
app.post('/send-otp', handle(async (req, res) => {
    const { email } = req.body
    if (typeof email !== 'string' || !(await user.exists({ email }))) return res.send('User not found')
    const otp = crypto.randomInt(100000, 1000000).toString()
    await user.updateOne({ email }, { resetOtp: await bcrypt.hash(otp, 10), resetOtpExpires: Date.now() + 10 * 60 * 1000 })
    sendOtpEmail(email, otp)
    res.send('otp_sent')
}))

app.post('/verify-otp', handle(async (req, res) => {
    const { email, otp } = req.body
    const User = typeof email === 'string' && await user.findOne({ email })
    const valid = User && User.resetOtp && User.resetOtpExpires > Date.now() &&
        await bcrypt.compare(String(otp), User.resetOtp)
    if (!valid) return res.send('invalid_otp')
    // single use: clear the OTP once it has been exchanged
    await user.updateOne({ email }, { $unset: { resetOtp: 1, resetOtpExpires: 1 } })
    res.send({ resetToken: jwt.sign({ email, purpose: 'reset' }, process.env.JWT_SECRET, { expiresIn: '10m' }) })
}))

app.patch('/reset-password', handle(async (req, res) => {
    const { resetToken, password } = req.body
    let payload
    try {
        payload = jwt.verify(resetToken, process.env.JWT_SECRET)
    } catch {
        return res.send('password_not_reset')
    }
    if (payload.purpose !== 'reset' || typeof password !== 'string' || password.length < 6) {
        return res.send('password_not_reset')
    }
    const result = await user.updateOne({ email: payload.email }, { password: await hashPassword(password) })
    res.send(result.matchedCount ? 'password_reset' : 'password_not_reset')
}))

// PROFILE (email can't be changed here: it identifies the account)
app.patch("/updatedetails", requireUser, handle(async (req, res) => {
    const { profilePic, firstName, lastName, gender, number } = req.body
    await user.updateOne({ _id: req.user._id }, { profilePic, firstName, lastName, gender, number })
    res.send('updated')
}))

// FAVOURITES
app.post("/addfavourite", requireUser, handle(async (req, res) => {
    const { id } = req.body
    if (!isId(id)) return res.send("not_save")
    await user.updateOne({ _id: req.user._id }, { $addToSet: { myfavourites: id } })
    res.send('save')
}))

app.post("/addfavourite/delete", requireUser, handle(async (req, res) => {
    const { id } = req.body
    if (!isId(id)) return res.status(400).send('invalid_id')
    await user.updateOne({ _id: req.user._id }, { $pull: { myfavourites: id } })
    res.send('done')
}))

// REVIEWS: name and picture come from the logged-in account
app.post("/review", requireUser, handle(async (req, res) => {
    const { id, review } = req.body.reviewData || {}
    const rating = Math.min(5, Math.max(0, Number(req.body.reviewData?.rating) || 0))
    if (!isId(id) || typeof review !== 'string' || !review.trim()) return res.status(400).send('invalid_review')
    const { profilePic, firstName, lastName } = req.user
    const updated = await cards.findByIdAndUpdate(id, {
        $push: { reviews: { _id: new mongoose.Types.ObjectId(), profilePic, name: `${firstName} ${lastName}`, review: review.trim(), rating, createdAt: new Date() } }
    })
    if (!updated) return res.status(404).send('not_found')
    res.send("ok")
}))

// CONTACT FORM
app.post("/usersdetails", handle(async (req, res) => {
    const { Name, Phone, Email, Subject, Message } = req.body;
    await UserDetails({ Name, Phone, Email, Subject, Message }).save();
    res.send('done');
}))

// DARK / LIGHT MODE
app.post('/light', requireUser, handle(async (req, res) => {
    await user.updateOne({ _id: req.user._id }, { lightMode: Boolean(req.body.mode) })
    res.send('done')
}))

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`)
})
