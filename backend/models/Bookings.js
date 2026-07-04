const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    guestName: {
        type: String,
        required: true
    },

    guestEmail: {
        type: String,
        required: true
    },

    roomName: {
        type: String,
        required: true
    },

    roomBasePrice: {
        type: Number,
        required: true
    },

    extraGuestsCount: Number,

    extraGuestsTotalFee: Number,

    singleNightRoomRate: Number,

    nights: Number,

    totalRoomCost: Number,

    restaurantCoverage: String,

    restaurantCost: Number,

    grandTotal: Number

}, {
    timestamps: true
});

module.exports = mongoose.model("Booking", bookingSchema);