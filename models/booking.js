const { DataTypes } = require("sequelize");
const Sequelize = require("../utils/de-connection");

const Booking = Sequelize.define('booking',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
        allowNull:false,
    },
    seatNumber:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
})

module.exports = Booking;