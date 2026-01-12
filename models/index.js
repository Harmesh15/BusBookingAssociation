const Bus = require("./bus");
const User = require("./user");
const Booking = require("./booking");


// one to many

User.hasMany(Booking);
Booking.belongsTo(User);

Bus.hasMany(Booking);
Booking.belongsTo(Bus);

module.exports = {
    Bus,
    User,
    Booking
}