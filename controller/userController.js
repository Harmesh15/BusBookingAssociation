const User = require("../models/user");
const Bus = require("../models/bus");
const { Booking } = require("../models");

const addUserEntries = async (req,res) => {
    console.log(req.body);

    try {
        const {name,email} = req.body;
        console.log(name,email);

        const user = await User.create({
            name:name,
            email:email

        })
        res.status(201).json(`user with name ${name} created`);

    } catch (error) {
        res.status(500).json({ 'error': error.message });
    }
}

const makeBooking = async (req,res)=>{
      try{
            const booking = await Booking.create(req.body);
            console.log(booking);
            res.status(201).json(booking)
     }catch(error){
        res.status(500).json({"error":error.message});
    }
}


const getUserBookings = async (req,res)=>{
      try{
        const booking = await Booking.findAll({
        where :{ userId:req.params.id},
        include:{
            model:Bus,
            attributes:["busNumber"]
        }
    })
    res.json(booking);
      }catch(error){
        res.status(500).json({"error":error.message});
      }
}

module.exports = {
    addUserEntries,
    makeBooking,
    getUserBookings
}
