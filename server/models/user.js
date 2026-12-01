const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    profilePic: {
        type: String,
    },
    firstName: {
        type: String
    },
    lastName: {
        type: String
    },
    email: {
        type: String,
        unique: true
    },
    password: {
        type: String
    },
    gender: {
        type: String
    },
    number: {
        type: Number
    },
    addcart: {
        type: [mongoose.Schema.Types.ObjectId],
        ref: 'cards'
    },
    myitems: {
        type: [mongoose.Schema.Types.ObjectId],
        ref: 'cards'
    },
    myfavourites: {
        type: [mongoose.Schema.Types.ObjectId],
        ref: 'cards'
    },
    orderhistory: [{
        id: {
            type: [mongoose.Schema.Types.ObjectId],
            ref: 'cards'
        },
        amount: {
            type: Number
        },
        orderId: {
            type: String
        },
        createdAt: {
            type: Date,
            default: Date.now
        }
    }]
    ,
    newItems: {
        type: [mongoose.Schema.Types.ObjectId],
        ref: 'cards'
    }
    , resetOtp: {
        type: String
    }
    , resetOtpExpires: {
        type: Number
    }
    , resetOtpAttempts: {
        type: Number
    }
    , resetOtpSentAt: {
        type: Number
    }
    // bumped on password reset to sign out every existing session
    , tokenVersion: {
        type: Number,
        default: 0
    }
    , lightMode: {
        type: Boolean
    }
    , createdAt: {
        type: Date,
        default: Date.now
    }
}
)
const user = mongoose.model('user', userSchema)
module.exports = user;