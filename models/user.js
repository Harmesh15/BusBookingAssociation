const {DataTypes} = require("sequelize");
const Sequelize = require("../utils/de-connection");

const User =  Sequelize.define('users',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
        allowNull:false
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
     email:{
        type:DataTypes.STRING,
        allowNull:false
    }
}) 

module.exports = User;