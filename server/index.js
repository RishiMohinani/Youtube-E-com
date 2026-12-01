require("dotenv").config();
const crypto = require('crypto')
const mongoose = require('mongoose')
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')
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
const { valid } = require('./security')

// Refuse to start with a missing or guessable signing secret: anyone who cracks it can forge logins.
for (const key of ['DB', 'JWT_SECRET', 'RAZORPAY_KEY_ID', 'RAZORPAY_SECRET']) {
    if (!process.env[key]) { console.error(`Missing ${key} in .env`); process.exit(1) }
}
if (process.env.JWT_SECRET.length < 32) { console.error('JWT_SECRET must be at least 32 random characters'); process.exit(1) }

const app = express()
const PORT = process.env.PORT || 3000
const CLIENT_ORIGINS = (process.env.CLIENT_ORIGIN || 'http://localhost:5173').split(',').map(s => s.trim())
const PROD = process.env.NODE_ENV === 'production'
// 'lax' when the site and API share a site (localhost, same domain); 'none' when they live on different domains
const SAME_SITE = process.env.COOKIE_SAMESITE || 'lax'
const JWT_OPTS = { algorithms: ['HS256'] }
// never send these to the browser
const PRIVATE_FIELDS = '-password -resetOtp -resetOtpExpires -resetOtpAttempts -resetOtpSentAt -tokenVersion'

// Every query filter is sanitised: a `$` operator smuggled in from a request body becomes a literal value.
mongoose.set('sanitizeFilter', true)

app.set('trust proxy', 1) // behind one proxy (Render, Vercel, nginx) so rate limits see the real IP
app.use(helmet())
app.use(cors({ origin: CLIENT_ORIGINS, methods: ["POST", "GET", "DELETE", "PATCH"], credentials: true }))
app.use(express.json({ limit: '20kb' }))
app.use(cookieParser())

// CSRF defence in depth: state-changing requests must come from our own site (or have no Origin, e.g. curl).
app.use((req, res, next) => {
    const origin = req.headers.origin
    if (req.method !== 'GET' && origin && !CLIENT_ORIGINS.includes(origin)) return res.status(403).send('forbidden_origin')
    next()
})

const limiter = (windowMin, max) => rateLimit({ windowMs: windowMin * 60 * 1000, limit: max, standardHeaders: 'draft-7', legacyHeaders: false, message: 'too_many_requests' })
app.use(limiter(1, 300)) // general ceiling per IP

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

const COOKIE = { httpOnly: true, sameSite: SAME_SITE, secure: PROD || SAME_SITE === 'none', path: '/' }

// The login token lives only in an httpOnly cookie, so scripts on the page can never read it.
const requireUser = async (req, res, next) => {
    try {
        let payload
        try {
            payload = jwt.verify(req.cookies?.token, process.env.JWT_SECRET, JWT_OPTS)
        } catch {
            return res.status(401).send('unauthorized')
        }
        // reset tokens can't log in; old tokens signed with a bare email string are rejected too
        if (typeof payload !== 'object' || payload.purpose) return res.status(401).send('unauthorized')
        const User = await user.findOne({ email: payload.email })
        // a password reset bumps tokenVersion, which signs out every older session
        if (!User || (payload.v ?? 0) !== (User.tokenVersion ?? 0)) return res.status(401).send('unauthorized')
        req.user = User
        next()
    } catch (error) {
        console.error('auth:', error)
        res.status(500).send('server_error')
    }
}

const hashPassword = (password) => bcrypt.hash(password, 10)

// LOGIN
app.post('/login', limiter(15, 20), handle(async (req, res) => {
    const { email, password, remember } = req.body
    if (typeof email !== 'string' || typeof password !== 'string') return res.send('Invalid credentials')
    const User = await user.findOne({ email })
    if (!User || !(await bcrypt.compare(password, User.password))) {
        return res.send('Invalid credentials')
    }
    const maxAge = 28 * 24 * 60 * 60 * 1000
    const token = jwt.sign({ email, v: User.tokenVersion ?? 0 }, process.env.JWT_SECRET, { expiresIn: remember ? '28d' : '1d' })
    res.cookie('token', token, remember ? { ...COOKIE, maxAge } : COOKIE)
    res.send('ok')
}))

app.post('/logout', (req, res) => {
    res.clearCookie('token', COOKIE)
    res.send('ok')
})

// SIGN UP
app.post('/signup', limiter(60, 10), handle(async (req, res) => {
    const { firstName, lastName, number, email, gender, password } = req.body
    if (!valid.email(email) || !valid.newPassword(password) || !valid.name(firstName) || !valid.name(lastName) || !valid.phone(number) || !valid.gender(gender)) {
        return res.status(400).send('invalid_data')
    }
    if (await user.exists({ email })) return res.send("user_already_exist")
    const profilePic = gender == "Male" ? "https://i.pinimg.com/originals/be/2d/30/be2d307e7f0004d3b014ee1120756a93.png" : "https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-chat/ava1-bg.webp"
    await user({ profilePic, firstName: firstName.trim(), lastName: lastName.trim(), email, gender, number, password: await hashPassword(password) }).save()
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
    if (typeof value !== 'string' || value.length > 100) return res.send([])
    const num = value.match(/\d+/)
    if (num) {
        // displayed prices are half the stored price; trusted() marks our own operators as safe
        return res.send(await cards.find(mongoose.trusted({ price: { $lt: Number(num[0]) * 2 } })))
    }
    const pattern = { $regex: escapeRegex(value), $options: "i" }
    res.send(await cards.find(mongoose.trusted({ $or: [{ categorise: pattern }, { title: pattern }] })))
}))

// CART
app.post("/addcart", requireUser, handle(async (req, res) => {
    const { id } = req.body
    if (!isId(id)) return res.status(400).send('invalid_id')
    if (!(await cards.exists({ _id: id }))) return res.status(404).send('not_found')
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
    await user.updateOne({ _id: req.user._id }, { $pull: { addcart: id } })
    res.send('ok')
}))

// PAYMENT: the amount always comes from the user's cart in the database, never from the browser.
app.post("/create-order", requireUser, limiter(15, 30), handle(async (req, res) => {
    const { addcart } = await user.findById(req.user._id).populate('addcart')
    if (!addcart.length) return res.status(400).json({ error: 'cart_empty' })
    const order = await razorpayInstance.orders.create({
        amount: cartTotal(addcart) * 100, // paise
        currency: "INR",
        receipt: `rcpt_${Date.now()}`,
        notes: { userId: String(req.user._id) },
    });
    res.status(200).json({ id: order.id, amount: order.amount, currency: order.currency });
}))

app.post("/addcart/purchase", requireUser, handle(async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body
    if (![razorpay_order_id, razorpay_payment_id, razorpay_signature].every(v => typeof v === 'string' && v.length < 200)) {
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

// PASSWORD RESET: OTP is emailed, stored hashed, limited to 5 guesses, and only exchanged for a short-lived reset token.
// The reply is the same whether or not the email has an account, so the form can't be used to discover users.
app.post('/send-otp', limiter(15, 5), handle(async (req, res) => {
    const { email } = req.body
    if (!valid.email(email)) return res.send('otp_sent')
    const User = await user.findOne({ email })
    // one email per minute per account, so the form can't be used to flood someone's inbox
    if (User && !(User.resetOtpSentAt > Date.now() - 60 * 1000)) {
        const otp = crypto.randomInt(100000, 1000000).toString()
        await user.updateOne({ email }, { resetOtp: await bcrypt.hash(otp, 10), resetOtpExpires: Date.now() + 10 * 60 * 1000, resetOtpAttempts: 0, resetOtpSentAt: Date.now() })
        sendOtpEmail(email, otp)
    }
    res.send('otp_sent')
}))

app.post('/verify-otp', limiter(15, 15), handle(async (req, res) => {
    const { email, otp } = req.body
    const User = valid.email(email) && await user.findOne({ email })
    if (!User || !User.resetOtp || !(User.resetOtpExpires > Date.now()) || (User.resetOtpAttempts ?? 0) >= 5) return res.send('invalid_otp')
    if (!(await bcrypt.compare(String(otp).slice(0, 10), User.resetOtp))) {
        await user.updateOne({ email }, { $inc: { resetOtpAttempts: 1 } })
        return res.send('invalid_otp')
    }
    // single use: clear the OTP once it has been exchanged
    await user.updateOne({ email }, { $unset: { resetOtp: 1, resetOtpExpires: 1, resetOtpAttempts: 1 } })
    res.send({ resetToken: jwt.sign({ email, purpose: 'reset' }, process.env.JWT_SECRET, { expiresIn: '10m' }) })
}))

app.patch('/reset-password', limiter(15, 10), handle(async (req, res) => {
    const { resetToken, password } = req.body
    let payload
    try {
        payload = jwt.verify(resetToken, process.env.JWT_SECRET, JWT_OPTS)
    } catch {
        return res.send('password_not_reset')
    }
    if (payload.purpose !== 'reset' || !valid.newPassword(password)) return res.send('password_not_reset')
    // bumping tokenVersion signs the account out everywhere
    const result = await user.updateOne({ email: payload.email }, { password: await hashPassword(password), $inc: { tokenVersion: 1 } })
    res.send(result.matchedCount ? 'password_reset' : 'password_not_reset')
}))

// PROFILE (email can't be changed here: it identifies the account)
app.patch("/updatedetails", requireUser, handle(async (req, res) => {
    const { profilePic, firstName, lastName, gender, number } = req.body
    if (!valid.name(firstName) || !valid.name(lastName) || !valid.gender(gender) || !valid.phone(number) || !valid.avatar(profilePic)) {
        return res.status(400).send('invalid_data')
    }
    await user.updateOne({ _id: req.user._id }, { profilePic, firstName: firstName.trim(), lastName: lastName.trim(), gender, number })
    res.send('updated')
}))

// FAVOURITES
app.post("/addfavourite", requireUser, handle(async (req, res) => {
    const { id } = req.body
    if (!isId(id) || !(await cards.exists({ _id: id }))) return res.send("not_save")
    await user.updateOne({ _id: req.user._id }, { $addToSet: { myfavourites: id } })
    res.send('save')
}))

app.post("/addfavourite/delete", requireUser, handle(async (req, res) => {
    const { id } = req.body
    if (!isId(id)) return res.status(400).send('invalid_id')
    await user.updateOne({ _id: req.user._id }, { $pull: { myfavourites: id } })
    res.send('done')
}))

// REVIEWS: only buyers, one review each; name and picture come from the logged-in account
app.post("/review", requireUser, limiter(60, 20), handle(async (req, res) => {
    const { id, review } = req.body.reviewData || {}
    const rating = Math.round(Number(req.body.reviewData?.rating))
    if (!isId(id) || !valid.text(review, 1, 1000) || !(rating >= 1 && rating <= 5)) return res.status(400).send('invalid_review')
    if (!req.user.myitems.some(i => String(i) === id)) return res.status(403).send('not_purchased')
    const card = await cards.findById(id)
    if (!card) return res.status(404).send('not_found')
    if ((card.get('reviews') || []).some(r => String(r.userId) === String(req.user._id))) return res.status(409).send('already_reviewed')
    const { profilePic, firstName, lastName } = req.user
    await cards.updateOne({ _id: id }, {
        $push: { reviews: { _id: new mongoose.Types.ObjectId(), userId: req.user._id, profilePic, name: `${firstName} ${lastName}`, review: review.trim(), rating, createdAt: new Date() } }
    })
    res.send("ok")
}))

// CONTACT FORM: signed-in users only; name and email come from the account, not the request
app.post("/usersdetails", requireUser, limiter(60, 10), handle(async (req, res) => {
    const { Phone, Subject, Message } = req.body;
    if (!valid.phone(Phone) || !valid.text(Subject, 1, 120) || !valid.text(Message, 1, 2000)) return res.status(400).send('invalid_data')
    const { firstName, lastName, email } = req.user
    await UserDetails({ Name: `${firstName} ${lastName}`, Phone: String(Phone), Email: email, Subject: Subject.trim(), Message: Message.trim(), userId: req.user._id, createdAt: new Date() }).save();
    res.send('done');
}))

// DARK / LIGHT MODE
app.post('/light', requireUser, handle(async (req, res) => {
    await user.updateOne({ _id: req.user._id }, { lightMode: Boolean(req.body.mode) })
    res.send('done')
}))

// Unknown routes and malformed JSON get short, generic answers (no stack traces)
app.use((req, res) => res.status(404).send('not_found'))
app.use((err, req, res, next) => {
    if (err.type === 'entity.too.large') return res.status(413).send('too_large')
    if (err.type === 'entity.parse.failed') return res.status(400).send('bad_json')
    console.error(err)
    res.status(500).send('server_error')
})

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`)
})
