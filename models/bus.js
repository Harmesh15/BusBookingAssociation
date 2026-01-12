const {DataTypes} = require("sequelize");
const Sequelize = require("../utils/de-connection");


const Bus = Sequelize.define('buses',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
        allowNull:false
    },
    busNumber:{
        type:DataTypes.STRING,
        allowNull:true
    },
    totalSeats:{
        type:DataTypes.INTEGER,
        allowNull:true
    },
    availableSeats:{
        type:DataTypes.INTEGER,
        allowNull:true
    }
})

module.exports = Bus;